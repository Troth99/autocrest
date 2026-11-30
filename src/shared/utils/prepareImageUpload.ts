// Resize once before uploading so image delivery needs no transformation service.
export async function prepareImageUpload(
  file: File,
  maxWidth: number,
): Promise<{ file: File; width: number }> {
  // Match the supported formats and 2 MB limit enforced by the upload services.
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size === 0 ||
    file.size > 2 * 1024 * 1024
  ) {
    throw new Error("Choose a JPG, PNG or WebP image under 2 MB.");
  }

  let image: ImageBitmap;
  try {
    // Decode the file into pixels that the browser can draw onto a canvas.
    image = await createImageBitmap(file);
  } catch {
    throw new Error(
      "This image could not be opened. Please choose another photo.",
    );
  }

  try {
    // Fit the width within maxWidth, preserving proportions.
    // Capping the scale at 1 prevents enlarging smaller images.
    const scale = Math.min(
      1,
      maxWidth / image.width,
    );
    // Draw the resized image onto an offscreen canvas; nothing is added to the page.
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare the image.");
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    // Encode the resized pixels as WebP at 75% quality.
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/webp", 0.75);
    });
    // Reject failed encoding or a browser fallback to another image format.
    if (!blob || blob.type !== "image/webp") {
      throw new Error("Your browser could not create a WebP image.");
    }
    // The compressed output must still fit the server's upload limit.
    if (blob.size > 2 * 1024 * 1024) {
      throw new Error(
        "The prepared image is too large. Please choose another photo.",
      );
    }

    // Wrap the encoded bytes in a File with a matching extension and MIME type.
    return {
      file: new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webp`, {
        type: "image/webp",
      }),
      // Use the actual width in srcSet, including when the original was smaller.
      width: canvas.width,
    };
  } finally {
    // Release the decoded image memory on both success and failure.
    image.close();
  }
}

export async function prepareVehiclePhotoUpload(file: File) {
  const small = await prepareImageUpload(file, 640);
  // Avoid storing duplicate versions when the original already fits the small size.
  if (small.width < 640) return [small];
  const large = await prepareImageUpload(file, 1280);
  return large.width === small.width ? [small] : [small, large];
}
