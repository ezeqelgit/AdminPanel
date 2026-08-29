import { MAX_POST_IMAGES } from '@shared/constants/posts';
import { mkdirSync } from 'fs';
import { extname, join } from 'path';
import { diskStorage } from 'multer';

export const UPLOADS_DIR =
  process.env.UPLOADS_DIR ?? join(process.cwd(), '..', 'cdn', 'uploads');

mkdirSync(UPLOADS_DIR, { recursive: true });

export type UploadedImage = {
  filename: string;
  originalname: string;
  mimetype: string;
  size: number;
};

export const imagesUploadOptions = {
  storage: diskStorage({
    destination: UPLOADS_DIR,
    filename: (
      _req: unknown,
      file: { originalname: string },
      callback: (error: Error | null, filename: string) => void,
    ) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      callback(null, `${unique}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (
    _req: unknown,
    file: { mimetype: string },
    callback: (error: Error | null, acceptFile: boolean) => void,
  ) => {
    if (!file.mimetype.startsWith('image/')) {
      callback(new Error('Only image files are allowed'), false);
      return;
    }
    callback(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: MAX_POST_IMAGES,
  },
};
