import { existsSync, unlinkSync } from 'fs';
import { basename, join } from 'path';
import { UPLOADS_DIR } from '../config/upload.config';

export function removeImageFile(imagePath: string) {
  const filename = basename(imagePath);
  const filePath = join(UPLOADS_DIR, filename);
  if (existsSync(filePath)) {
    unlinkSync(filePath);
  }
}

export function removePostImages(content: { image?: string[] }[]) {
  for (const item of content) {
    for (const imagePath of item.image ?? []) {
      removeImageFile(imagePath);
    }
  }
}
