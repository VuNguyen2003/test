# HolaGroup CRM - Backend API

Cung cấp API cho hệ thống CRM dựa trên Node.js, Express và Prisma 7.

## 🛠 Stack kỹ thuật
- **Ngôn ngữ**: TypeScript
- **Framework**: Express.js
- **Database**: Prisma 7 (với PostgreSQL adapter).
- **Validation**: [Zod](https://zod.dev/) (Kiểm soát dữ liệu đầu vào chặt chẽ).
- **Authentication**: JWT (JSON Web Token) & bcryptjs.
- **Real-time**: Socket.io.
- **File Handling**: Multer (Upload) & Sharp (Xử lý/Nén ảnh WebP).
- **Documentation**: Swagger UI & swagger-jsdoc.
- **Utilities**: Dayjs (Thời gian), ExcelJS (Xuất file Excel), http-status-codes.

---

## 🏗 Thư viện chính sử dụng
Hệ thống được xây dựng dựa trên các thư viện hiện đại để đảm bảo hiệu năng và tính bảo mật:

| Thư viện | Công dụng |
| :--- | :--- |
| **express** | Framework web chính |
| **prisma** | ORM thế hệ mới để làm việc với DB |
| **zod** | Schema validation cho Request Body/Query |
| **jsonwebtoken** | Xử lý mã hóa và xác thực người dùng |
| **bcryptjs** | Mã hóa mật khẩu an toàn |
| **socket.io** | Truyền tải dữ liệu thời gian thực (Real-time) |
| **sharp** | Nén và tối ưu hóa hình ảnh (WebP) |
| **multer** | Middleware xử lý upload file |
| **swagger-ui-express** | Hiển thị tài liệu API trực quan |
| **exceljs** | Hỗ trợ xuất báo cáo định dạng Excel |

---

## 🔄 Quy trình tự động hóa (Automation)

Hệ thống sử dụng file `entrypoint.sh` để đảm bảo Database luôn sẵn sàng trước khi ứng dụng khởi chạy.

### Các bước tự động:
1.  **Wait for DB**: Đợi Database sẵn sàng kết nối.
2.  **DB Push**: Tự động đồng bộ Schema từ file `schema.prisma`.
3.  **Idempotent Seed**: Đổ dữ liệu mẫu vào 8 Phase nghiệp vụ:
    - **Phase 1**: System, Role (Admin/Sales), Permissions, Users.
    - **Phase 2**: Products, Categories, Warehouses.
    - **Phase 3**: Campaigns, Leads.
    - **Phase 4**: Customers, Contacts.
    - **Phase 5**: Opportunities, Quotations.
    - **Phase 6 & 7**: Orders, Contracts, Invoices, Payments.
    - **Phase 8**: Tags & Supporting features.

---

## 👨‍💻 Hướng dẫn Phát triển

### Cấu trúc thư mục:
- `prisma/`: Chứa file schema và script seeding.
- `src/config`: Cấu hình Prisma và Pool.
- `src/controllers`, `src/services`: Logic nghiệp vụ.

### Các lệnh quan trọng:
- `npm run dev`: Chạy môi trường phát triển (trong Docker).
- `npm run build`: Biên dịch TypeScript sang JavaScript.
- `npx prisma studio`: Mở giao diện quản trị DB.

### Đồng bộ Prisma Client:
Dự án sử dụng Prisma 7 với Adapter chung (`PrismaPg`). Mọi truy vấn nên sử dụng instance chung tại `src/config/prisma.ts`.

---
© 2026 CRM Backend Team.
