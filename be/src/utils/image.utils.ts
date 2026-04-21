import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

/**
 * Hàm xử lý ảnh: Nén, Resize và lưu vào thư mục chỉ định
 * @param buffer - Data ảnh thô từ Multer
 * @param folder - Thư mục đích (avatars/products...)
 * @param filename - Tên file mong muốn
 * @returns - Đường dẫn file đã lưu
 */
export const processImage = async (
  buffer: Buffer,
  folder: string,
  filename: string
): Promise<string> => {
  const uploadPath = path.join('uploads', folder);
  
  // Tự động tạo thư mục nếu chưa có
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  const outputFilename = `${Date.now()}-${filename.split('.')[0]}.webp`;
  const outputPath = path.join(uploadPath, outputFilename);

  await sharp(buffer)
    .resize(800, 800, {
      fit: sharp.fit.inside,
      withoutEnlargement: true,
    })
    .toFormat('webp')
    .webp({ quality: 80 })
    .toFile(outputPath);

  return `/uploads/${folder}/${outputFilename}`;
};
