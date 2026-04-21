# 📘 Quy tắc làm việc trên GitHub (HolaGroup CRM)

Chào mừng các bạn đến với team HolaGroup CRM! Để dự án chạy trơn tru và chuyên nghiệp, tất cả thành viên cần tuân thủ bộ quy tắc Git & GitHub sau đây.

## 1. 🌿 Quy tắc chia nhánh (Branching Strategy)

**TUYỆT ĐỐI KHÔNG** push code trực tiếp lên nhánh `main`. Nhánh `main` là nơi chứa code đã chạy ổn định để deploy.

### Cách đặt tên nhánh:
- **Tính năng mới**: `feature/ten-tinh-nang` (VD: `feature/login-jwt`)
- **Sửa lỗi**: `bugfix/ten-loi` (VD: `bugfix/missing-avatar`)
- **Tài liệu**: `docs/ten-tai-lieu` (VD: `docs/update-readme`)

---

## 2. 📝 Quy tắc viết Commit Message (Conventional Commits)

Đừng viết commit kiểu "fix lỗi", "cập nhật". Hãy dùng format sau:
`type: [Mô tả ngắn bằng Tiếng Việt hoặc Tiếng Anh]`

### Các loại `type` phổ biến:
- `feat`: Thêm tính năng mới.
- `fix`: Sửa lỗi.
- `docs`: Thay đổi tài liệu (`README.md`, v.v.).
- `style`: Thay đổi định dạng code (không ảnh hưởng logic).
- `refactor`: Sửa code nhưng không thay đổi tính năng.

**Ví dụ**: `feat: thêm API đăng ký người dùng mới`

---

## 3. 🔃 Quy trình Pull Request (PR)

Khi hoàn thành một tính năng, bạn không được tự ý merge mà phải tạo Pull Request để team kiểm tra:

1. **Push** nhánh của bạn lên GitHub.
2. Lên GitHub, nhấn **Create Pull Request**.
3. **Mô tả**: Viết ngắn gọn những gì bạn đã làm.
4. **Reviewer**: Tag ít nhất 1 thành viên khác để review code.
5. **Merge**: Chỉ được merge sau khi có ít nhất 1 sự đồng ý (Approve) và đã vượt qua các bài test.

---

## 4. 🛡 Nguyên tắc "An toàn là trên hết"

Trước khi tạo Pull Request hoặc sau khi kéo code mới về, bạn **BẮT BUỘC** phải:
1. Chạy `docker compose up -d --build` để đảm bảo code mới không làm hỏng hệ thống.
2. Kiểm tra xem các cổng `5173` (Frontend) và `5000` (Backend) có chạy ổn định không.

---

## 5. 🔄 Đồng bộ hóa thường xuyên

Trước khi bắt đầu code tính năng mới mỗi ngày, hãy luôn nhớ:
```bash
git checkout main
git pull origin main
git checkout -b feature/tinh-nang-cua-ban
```
Việc này giúp bạn luôn code trên nền tảng mới nhất, tránh được các xung đột (conflict) đau đầu về sau.

---
© 2026 HolaGroup CRM - Professional Development Workflow.
