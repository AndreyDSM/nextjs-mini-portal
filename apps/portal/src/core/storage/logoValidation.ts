import { validateFile, allowedImageTypes } from "./fileValidation";

export function validateLogo(file: File) {
  validateFile(file, 0.9, allowedImageTypes);
}
