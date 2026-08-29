import type { UploadedImage } from '../config/upload.config'

export function toUploadPaths(files: UploadedImage[] = []) {
  return files.map((file) => `/uploads/${file.filename}`)
}
