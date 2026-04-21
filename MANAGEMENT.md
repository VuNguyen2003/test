# 🚀 Sổ tay Quản trị Dự án (Dành cho Team Leader)

Chào bạn, đây là hướng dẫn chi tiết giúp bạn quản lý dự án và nhóm phát triển trên GitHub một cách chuyên nghiệp.

## 1. 👥 Quản lý Thành viên (Onboarding)

### Mời thành viên:
- Vào tab **Settings** của Repo -> **Collaborators** -> **Add people**.
- **Phân quyền (Roles)**:
    - **Write**: Dành cho các bạn sinh viên (đủ để tạo branch và PR).
    - **Maintain/Admin**: Chỉ dành cho bạn hoặc người quản lý nòng cốt.

---

## 2. 🌲 Quản lý Nhánh (Branch Management)

Dự án nên vận hành theo mô hình **Git Flow** đơn giản:

### Khởi tạo nhánh `develop`:
Bạn cần tạo nhánh này từ `main` ngay lúc đầu. Đội ngũ sẽ code trên `feature/*` và merge vào `develop`.
```bash
git checkout main
git checkout -b develop
git push origin develop
```

### Quy tắc bảo vệ nhánh (Branch Protection Rules):
Đây là bước **QUAN TRỌNG NHẤT** để tránh sinh viên làm hỏng code.
- Vào **Settings** -> **Branches** -> **Add branch protection rule**.
- Áp dụng cho cả `main` và `develop`:
    - ✅ **Require a pull request before merging**: Buộc phải qua PR.
    - ✅ **Required approvals**: Đặt là `1` (cần 1 người review).
    - ✅ **Dismiss stale pull request approvals...**: Hủy approve nếu có code mới push lên.
    - ✅ **Restrict who can push to matching branches**: Ngăn cản việc push trực tiếp.

---

## 3. 🔍 Quy trình Kiểm soát Chất lượng (Review)

Khi một thành viên tạo Pull Request (PR) vào `develop`:
1. **Kiểm tra sơ bộ**: Xem các sửa đổi có nằm trong scope không?
2. **Review Code**: Chú ý các lỗi cơ bản, logic hoặc cấu trúc file.
3. **Thảo luận**: Sử dụng tính năng Comment ngay trên dòng code để hướng dẫn các bạn nếu code chưa chuẩn.
4. **Approve**: Sau khi bạn hoặc leader khác Approve, PR mới có thể Merge.

---

## 4. 📅 Quản lý Công việc (Task Management)

Sử dụng **GitHub Issues** hoặc **GitHub Projects** (tab Projects ở trên đầu repo) để giao việc:
- **Tạo Issue**: Mỗi tính năng/bug là 1 Issue riêng.
- **Assign**: Gán Issue cho đúng bạn thực hiện.
- **Labels**: Dùng nhãn `feature`, `bug`, `priority` để dễ phân loại.

---

## 5. 📦 Đóng gói & Phát hành (Releases)

Khi nhánh `develop` đã đầy đủ tính năng và ổn định:
1. Merge `develop` vào `main`.
2. Tạo một **Release** trên GitHub để đánh dấu phiên bản (VD: `v1.0.0`).
3. Ghi chú các tính năng mới đã hoàn thành.

---
© 2026 HolaGroup CRM - Project Administration Handbook.
