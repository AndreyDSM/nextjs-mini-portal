export const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
export const allowedDocumentTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
];

export function validateFile(file: File, maxSizeMB: number, allowedTypes: string[]) {
  const maxBytes = maxSizeMB * 1024 * 1024;

  if (file.size > maxBytes) {
    throw new Error(`Tamanho máximo permitido: ${maxSizeMB} MB`);
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error(`Tipo de arquivo inválido: ${file.type}`);
  }
}
