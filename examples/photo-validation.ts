// Example of validating a vehicle photo before showing a preview.
export function canPreviewVehiclePhoto(file: File): boolean {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  return (
    allowedTypes.includes(file.type) &&
    file.size > 0 &&
    file.size <= 2 * 1024 * 1024
  );
}

export function previewableVehiclePhotos(files: File[]): File[] {
  return files.filter((file) => canPreviewVehiclePhoto(file));
}
