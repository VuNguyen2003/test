#!/bin/sh

echo "⏳ Đang chờ Database sẵn sàng..."
# Đợi DB khởi động (đơn giản bằng cách ngủ vài giây, hoặc dùng công cụ kiểm tra cổng)
sleep 5

echo "🔄 Đang đồng bộ cấu hình Database (Prisma DB Push)..."
npx prisma db push --accept-data-loss

echo "🌱 Đang đổ dữ liệu mẫu (Prisma Seed)..."
npx prisma db seed

echo "🚀 Khởi động ứng dụng..."
exec "$@"
