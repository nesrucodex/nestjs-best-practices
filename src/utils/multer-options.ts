import { Request } from 'express';
import { diskStorage, Options } from 'multer';
import { extname } from 'path';

export const userProfileMulterOptions: Options = {
  storage: diskStorage({
    destination: './uploads/profiles',
    filename: (
      req: Request,
      file: Express.Multer.File,
      callback: (error: Error | null, filename: string) => void
    ) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      callback(null, `profile-${uniqueSuffix}${ext}`);
    },
  }),
  fileFilter: (
    req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null, acceptFile: boolean) => void
  ) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
      // Professional way: Pass an error to the callback instead of throwing
      return callback(new Error('Only image files are allowed!'), false);
    }
    callback(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit - Professional best practice
  },
};