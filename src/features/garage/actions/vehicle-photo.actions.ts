"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { VehiclePhoto } from "@/features/garage/types/vehicle-photo";
import requireUserWithMfa from "@/shared/services/auth-session.service";
import { withAccountFileWrite } from "@/shared/services/account-file-write.service";

const VEHICLE_PHOTO_BUCKET = "vehicle-photos";

// Return expected errors so Client Components can display them in production.
async function runPhotoMutation(operation: () => Promise<void>) {
  try {
    await operation();
    return { error: null };
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Could not update the vehicle photo. Please try again.",
    };
  }
}

export async function uploadVehiclePhoto(
  vehicleId: string,
  versions: { file: File; width: number }[],
) {
  return await runPhotoMutation(async () => {
    const { supabase, user } = await requireUserWithMfa();
    if (!z.uuid().safeParse(vehicleId).success) {
      throw new Error("Invalid vehicle ID format.");
    }
    if (
      !Array.isArray(versions) ||
      versions.length < 1 ||
      versions.length > 2 ||
      versions.some(
        (version) =>
          !(version.file instanceof File) ||
          version.file.type !== "image/webp" ||
          version.file.size === 0 ||
          version.file.size > 2 * 1024 * 1024 ||
          !Number.isInteger(version.width) ||
          version.width < 1 ||
          version.width > 1280,
      ) ||
      new Set(versions.map((version) => version.width)).size !== versions.length
    ) {
      throw new Error(
        "Choose another photo. The prepared image versions are invalid.",
      );
    }
    const { data: vehicle, error: vehicleError } = await supabase
      .from("vehicles")
      .select("id")
      .eq("id", vehicleId)
      .eq("userId", user.id)
      .is("archivedAt", null)
      .single();
    if (vehicleError || !vehicle) {
      throw new Error("This vehicle is not available for photo upload.");
    }

    await withAccountFileWrite(user.id, async () => {
      // Both versions share an upload ID; actual widths are stored in the filenames.
      const uploadId = crypto.randomUUID();
      const ordered = [...versions].sort((a, b) => b.width - a.width);
      const storage = supabase.storage.from(VEHICLE_PHOTO_BUCKET);
      const uploadedPaths: string[] = [];
      try {
        for (const version of ordered) {
          const path = [
            user.id,
            vehicleId,
            uploadId + "-w" + version.width + ".webp",
          ].join("/");
          const { error } = await storage.upload(path, version.file, {
            contentType: "image/webp",
            upsert: false,
          });
          if (error) throw new Error("Photo upload failed. Please try again.");
          uploadedPaths.push(path);
        }
        // Insert both records together only after all files have uploaded successfully.
        const { error } = await supabase.from("vehicle_photos").insert(
          uploadedPaths.map((path, index) => ({
            vehicleId,
            storagePath: path,
            isPrimary: index === 0,
            sortOrder: index,
          })),
        );
        if (error) throw new Error("Could not attach the photo to the vehicle.");
      } catch (error) {
        // Clean up this attempt without touching previously saved photos.
        if (uploadedPaths.length) {
          const { error: cleanupError } = await storage.remove(uploadedPaths);
          if (cleanupError) {
            throw new Error(
              "Photo upload failed and its uploaded files could not be cleaned up.",
            );
          }
        }
        throw error;
      }
    });
    revalidatePath("/garrage");
    revalidatePath("/vehicles/" + vehicleId);
  });
}

export async function getVehiclePhotoUrls(vehicleIds: string[]) {
  const { supabase } = await requireUserWithMfa();
  if (!z.array(z.uuid()).safeParse(vehicleIds).success) {
    throw new Error("Invalid vehicle IDs.");
  }
  const urls: Record<string, string> = {};
  const srcSets: Record<string, string> = {};
  if (!vehicleIds.length) return { urls, srcSets, error: null };

  const { data, error } = await supabase
    .from("vehicle_photos")
    .select("vehicleId, storagePath, isPrimary, sortOrder, createdAt")
    .in("vehicleId", vehicleIds)
    .order("isPrimary", { ascending: false })
    .order("sortOrder", { ascending: true })
    .order("createdAt", { ascending: false })
    .overrideTypes<
      Pick<
        VehiclePhoto,
        "vehicleId" | "storagePath" | "isPrimary" | "sortOrder" | "createdAt"
      >[]
    >();
  if (error)
    return { urls, srcSets, error: "Vehicle photos could not be loaded." };

  // Select the newest primary photo and locate its sibling sizes by upload ID.
  const primary = new Map<string, string>();
  for (const photo of data ?? []) {
    if (!primary.has(photo.vehicleId))
      primary.set(photo.vehicleId, photo.storagePath);
  }
  if (!primary.size) return { urls, srcSets, error: null };
  const selectedPaths = new Set(primary.values());
  for (const path of primary.values()) {
    const prefix = path.replace(/-w[0-9]+\.webp$/, "");
    if (prefix === path) continue; // Older uploads have only a single version.
    for (const photo of data ?? []) {
      if (photo.storagePath.replace(/-w[0-9]+\.webp$/, "") === prefix) {
        selectedPaths.add(photo.storagePath);
      }
    }
  }

  // Sign private files for one hour; no public bucket or transformation API is needed.
  const { data: signed, error: signedError } = await supabase.storage
    .from(VEHICLE_PHOTO_BUCKET)
    .createSignedUrls([...selectedPaths], 3600);
  if (signedError)
    return { urls, srcSets, error: "Vehicle photos could not be loaded." };
  const byPath = new Map(
    (signed ?? [])
      .filter((item) => item.signedUrl)
      .map((item) => [item.path, item.signedUrl]),
  );
  for (const [vehicleId, path] of primary) {
    const url = byPath.get(path);
    if (url) urls[vehicleId] = url;
    const prefix = path.replace(/-w[0-9]+\.webp$/, "");
    if (prefix === path) continue;
    const candidates: { url: string; width: number }[] = [];
    for (const candidate of selectedPaths) {
      if (candidate.replace(/-w[0-9]+\.webp$/, "") !== prefix) continue;
      const width = Number(candidate.match(/-w([0-9]+)\.webp$/)?.[1]);
      const signedUrl = byPath.get(candidate);
      if (signedUrl && width) candidates.push({ url: signedUrl, width });
    }
    srcSets[vehicleId] = candidates
      .sort((a, b) => a.width - b.width)
      .map((candidate) => candidate.url + " " + candidate.width + "w")
      .join(", ");
  }
  return {
    urls,
    srcSets,
    error: (signed ?? []).some((item) => item.error)
      ? "Some vehicle photos could not be loaded."
      : null,
  };
}

export async function removeVehiclePhotos(vehicleId: string) {
  return await runPhotoMutation(async () => {
    const { supabase, user } = await requireUserWithMfa();

    if (!z.uuid().safeParse(vehicleId).success) {
      throw new Error("Invalid vehicle ID format.");
    }

    // Verify ownership before removing any file.
    const { data: vehicle, error: vehicleError } = await supabase
      .from("vehicles")
      .select("id")
      .eq("id", vehicleId)
      .eq("userId", user.id)
      .is("archivedAt", null)
      .single();

    if (vehicleError || !vehicle) {
      throw new Error("This vehicle is not available.");
    }

    // Include older uploads so deleting the current photo cannot reveal another one.
    const { data: photos, error: photoError } = await supabase
      .from("vehicle_photos")
      .select("id, storagePath")
      .eq("vehicleId", vehicleId);

    if (photoError) {
      throw new Error("The vehicle photos could not be loaded.");
    }

    // Delete only the records whose files were selected, preserving concurrent uploads.
    const savedPhotos = photos ?? [];
    for (let offset = 0; offset < savedPhotos.length; offset += 100) {
      const batch = savedPhotos.slice(offset, offset + 100);
      const { error: storageError } = await supabase.storage
        .from(VEHICLE_PHOTO_BUCKET)
        .remove(batch.map((photo) => photo.storagePath));

      if (storageError) {
        throw new Error(
          "Could not remove all vehicle photo files. Please retry.",
        );
      }

      const { data: deleted, error: deleteError } = await supabase
        .from("vehicle_photos")
        .delete()
        .in(
          "id",
          batch.map((photo) => photo.id),
        )
        .eq("vehicleId", vehicleId)
        .select("id");

      if (deleteError || deleted?.length !== batch.length) {
        throw new Error(
          "Photo files were removed, but some database records could not be deleted. Please retry.",
        );
      }
    }
    revalidatePath("/garrage");
    revalidatePath(`/vehicles/${vehicleId}`);
  });
}
