# Capstone Express ORM - Pinterest API

Backend API + Giao diện Pinterest mini xây dựng bằng **Node.js, Express, Prisma ORM, SQLite, JWT và Swagger UI**.

## Chức năng chính
- **Auth**: Đăng ký (`POST /api/auth/register`), Đăng nhập JWT (`POST /api/auth/login`)
- **Trang chủ**: Danh sách ảnh (`GET /api/images`), Tìm kiếm theo tên (`GET /api/images/search?tenHinh=...`)
- **Trang chi tiết**: Chi tiết ảnh + người tạo (`GET /api/images/:hinhId`), Bình luận (`GET /api/comments/:hinhId`, `POST /api/comments`), Kiểm tra & Toggle Lưu ảnh (`GET /api/images/:hinhId/saved`, `POST /api/images/:hinhId/save`)
- **Trang quản lý ảnh**: Thông tin user (`GET /api/users/me`, `GET /api/users/:nguoiDungId`), Ảnh đã lưu (`GET /api/users/:nguoiDungId/saved-images`), Ảnh đã tạo (`GET /api/users/:nguoiDungId/created-images`), Đăng ảnh mới (`POST /api/images`), Xóa ảnh (`DELETE /api/images/:hinhId`)

## Chạy local
```bash
npm install
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```
- Web UI: `http://localhost:8081`
- Swagger UI: `http://localhost:8081/swagger`
- Tài khoản mẫu: `hung@pinterest.vn` / `123456` hoặc `linh@pinterest.vn` / `123456`

## Chạy test
```bash
npm test
```
