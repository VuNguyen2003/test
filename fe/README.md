# HolaGroup CRM - Frontend

Giao diện quản trị CRM chuyên nghiệp được xây dựng trên nền tảng React hiện đại, tối ưu cho tốc độ và trải nghiệm người dùng.

## 🚀 Công nghệ sử dụng

Dự án sử dụng bộ Stack hiện đại nhất hiện nay:

- **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vitejs.dev/).
- **Routing**: [React Router 7](https://reactrouter.com/) (Hỗ trợ Nested Layout).
- **State Management**: [Zustand](https://github.com/pmndrs/zustand).
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest).
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/).
- **Validation**: [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/).
- **Table & Charts**: [TanStack Table](https://tanstack.com/table/latest), [Echarts](https://echarts.apache.org/), [Recharts](https://recharts.org/).
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & Lucide Icons.

---

## 🏗 Thư viện chính sử dụng
Hệ thống Frontend được trang bị các thư viện mạnh mẽ để xử lý các tác vụ phức tạp:

| Thư viện | Công dụng |
| :--- | :--- |
| **@tanstack/react-query** | Quản lý cache và truy vấn dữ liệu từ API |
| **@tanstack/react-table** | Xử lý các bảng dữ liệu lớn (Sắp xếp, lọc, phân trang) |
| **zustand** | Quản lý State toàn cục (Global State) siêu nhẹ |
| **react-router-dom** | Điều hướng đa tầng và bảo vệ Route |
| **react-hook-form** | Xử lý Form hiệu năng cao, không lag |
| **zod** | Validation dữ liệu Form phía Client |
| **socket.io-client** | Kết nối Real-time với Backend |
| **sonner** | Hiển thị thông báo (Toast) hiện đại |
| **echarts / recharts** | Hiển thị biểu đồ báo cáo kinh doanh |
| **react-dropzone** | Hỗ trợ kéo thả upload hình ảnh/tài liệu |

---

## 📁 Cấu trúc thư mục trang (Pages)

Tổ chức theo đúng cấu trúc Sidebar để dễ dàng bảo trì:

```text
src/pages/crm/
├── dashboard/   # Tổng quan hệ thống
├── marketing/   # Chiến dịch, Tiềm năng
├── customers/   # Khách hàng, Người liên hệ
├── sales/       # Cơ hội, Báo giá, Hoạt động
├── orders/      # Đơn hàng, Giao hàng
├── inventory/   # Sản phẩm, Kho, Tồn kho
├── finance/     # Hợp đồng, Hóa đơn
├── personal/    # Công việc, Thông báo cá nhân
└── system/      # Quản trị người dùng, Quyền hạn
```

## 🐳 Chạy với Docker (Khuyên dùng)

Để đồng bộ với Backend và Database, bạn nên chạy toàn bộ hệ thống bằng Docker:

```bash
# Tại thư mục gốc của dự án
docker compose up -d --build
```
Giao diện sẽ có sẵn tại: [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Cài đặt và Chạy thử (Local)

Nếu bạn muốn chạy riêng Frontend trên máy cá nhân:

1. **Cài đặt thư viện**:
   ```bash
   npm install
   ```

2. **Cấu hình Environment**:
   Tạo file `.env` nếu chưa có:
   ```text
   VITE_API_URL=http://localhost:5000
   ```

3. **Chạy môi trường Development**:
   ```bash
   npm run dev
   ```

4. **Build Production**:
   ```bash
   npm run build
   ```

---
© 2026 CRM Frontend Team.
