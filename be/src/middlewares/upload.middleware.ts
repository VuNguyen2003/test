import multer from 'multer';
import path from 'path';
import { Request } from 'express';

// Cấu hình lưu trữ tạm thời trong bộ nhớ (để Sharp có thể xử lý trực tiếp)
const storage = multer.memoryStorage();

// Bộ lọc định dạng file
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Chỉ cho phép upload các định dạng ảnh (jpeg, jpg, png, webp)!'));
};

// Khởi tạo upload middleware
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Giới hạn 5MB
  },
});
