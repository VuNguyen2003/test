# HolaGroup CRM - Hệ thống quản trị quan hệ khách hàng

Chào mừng bạn đến với dự án **HolaGroup CRM**. Đây là hệ thống CRM chuyên nghiệp được thiết kế để tối ưu hóa quy trình kinh doanh từ Lead đến Doanh thu.

## 🚀 Khởi động nhanh (Quick Start)

Dự án được tối ưu hóa hoàn toàn cho Docker. Bạn chỉ cần duy nhất **1 lệnh** để dựng toàn bộ môi trường phát triển (Database, Backend, Frontend, Prisma Studio).

### Yêu cầu hệ thống:
- Đã cài đặt **Docker** và **Docker Compose**.

### Lệnh khởi chạy:
```bash
docker compose up -d --build
```

---

## 📊 Dashboard Dịch vụ

Sau khi khởi chạy thành công, bạn có thể truy cập các dịch vụ tại địa chỉ sau:

| Dịch vụ | Địa chỉ | Mô tả |
| :--- | :--- | :--- |
| **Frontend** | [http://localhost:5173](http://localhost:5173) | Giao diện người dùng (Vite + React) |
| **Backend API** | [http://localhost:5000](http://localhost:5000) | Express.js API |
| **Prisma Studio** | [http://localhost:5555](http://localhost:5555) | **Quản trị DB trực quan (Khuyên dùng)** |
| **API Docs** | [http://localhost:5000/api-docs](http://localhost:5000/api-docs) | Tài liệu Swagger/OpenAPI |
| **pgAdmin** | [http://localhost:5050](http://localhost:5050) | Quản trị Postgres nâng cao |

---

## 🛠 Hướng dẫn cho Thành viên nhóm

### 1. Dữ liệu mẫu (Database Seeding)
Hệ thống tự động nạp dữ liệu mẫu (8 giai đoạn nghiệp vụ) mỗi khi khởi động. Bạn có thể đăng nhập bằng tài khoản Admin mặc định:
- **Email**: `admin@holagroup.com`
- **Mật khẩu**: `123456` (hoặc cấu hình trong `be/prisma/seed.ts`)

### 2. Cập nhật Database Schema
Nếu bạn chỉnh sửa file `prisma/schema.prisma`, hãy chạy lệnh sau để đồng bộ:
```bash
docker compose up -d --build backend studio
```

### 3. Xem Log để Fix lỗi
```bash
docker compose logs backend -f
```

---

## 🏗 Cấu trúc thư mục
- `/be`: Backend (Node.js/Express, Prisma 7)
- `/fe`: Frontend (React, Vite, Tailwind CSS - Sắp ra mắt)
- `docker-compose.yml`: Cấu hình điều phối toàn bộ hệ thống.

---

## 🤝 Hướng dẫn Đóng góp (Contributing)
Dành cho các thành viên phát triển: Vui lòng đọc kỹ **[Quy tắc làm việc trên GitHub (CONTRIBUTING.md)](./CONTRIBUTING.md)**.

## 🚀 Quản trị Dự án (Management)
Dành cho Team Leader: Vui lòng xem **[Sổ tay Quản trị Dự án (MANAGEMENT.md)](./MANAGEMENT.md)** để biết cách mời thành viên và bảo vệ nhánh.

---
© 2026 HolaGroup CRM Team.
