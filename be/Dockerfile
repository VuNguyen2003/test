# Sử dụng Node.js bản stable
FROM node:20-alpine

# Cài đặt các thư viện hệ thống cần thiết cho Prisma (openssl)
RUN apk add --no-cache openssl

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy package files để cài đặt dependencies trước (tận dụng cache của Docker)
COPY package*.json ./
COPY prisma ./prisma/

# Cài đặt dependencies
RUN npm install

# Copy toàn bộ mã nguồn
COPY . .

# Tạo Prisma Client (Quan trọng cho Prisma 7)
RUN npx prisma generate

# Phân quyền thực thi cho entrypoint script
RUN chmod +x entrypoint.sh

# Mở cổng 5000
EXPOSE 5000

# Sử dụng entrypoint script để khởi chạy ứng dụng
ENTRYPOINT ["./entrypoint.sh"]
