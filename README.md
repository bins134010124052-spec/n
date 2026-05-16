# Hệ thống Quản lý Cửa hàng

Một công cụ CLI đơn giản và máy chủ HTTP cho thương mại điện tử được xây dựng bằng Node.js.

## Tính năng

- Công cụ CLI để quản lý sản phẩm, danh mục, người dùng và đơn hàng
- Máy chủ API HTTP với xác thực
- Lưu trữ dữ liệu dựa trên file JSON
- Xác thực JWT
- Mã hóa mật khẩu bằng crypto

## Cài đặt

```bash
npm install
```

## Thiết lập Môi trường

Sao chép file môi trường mẫu:

```bash
cp .env.example .env
```

Chỉnh sửa `.env` để đặt bí mật JWT của bạn.

## Tạo Dữ liệu Mẫu

Chạy script seed để điền dữ liệu mẫu:

```bash
npm run seed
```

## Chạy Ứng dụng

### Chế độ CLI

```bash
# Lệnh sản phẩm
node src/app.js cli product list
node src/app.js cli product add --name="iPhone 15" --price=25000000 --stock=100 --category="Điện thoại"
node src/app.js cli product update --id=1 --price=23000000
node src/app.js cli product delete --id=1

# Lệnh danh mục
node src/app.js cli category list
node src/app.js cli category add --name="Laptop"

# Lệnh người dùng
node src/app.js cli user register --name="Nguyễn Văn A" --email="a@gmail.com" --password="123456"
node src/app.js cli user login --email="a@gmail.com" --password="123456"

# Lệnh đơn hàng
node src/app.js cli order create --userId=1 --products="1:2,3:1"
node src/app.js cli order list --userId=1
```

### Chế độ Máy chủ

```bash
node src/app.js server
# hoặc
npm start
# hoặc để phát triển
npm run dev
```

Máy chủ sẽ chạy trên cổng 3000 (có thể cấu hình qua .env).

## Điểm cuối API

### Xác thực
- `POST /api/auth/register` - Đăng ký người dùng mới
- `POST /api/auth/login` - Đăng nhập và nhận token JWT
- `GET /api/auth/profile` - Lấy hồ sơ người dùng (cần xác thực)

### Sản phẩm
- `GET /api/products` - Liệt kê sản phẩm (tham số truy vấn: search, category, limit)
- `GET /api/products/:id` - Lấy sản phẩm theo ID
- `POST /api/products` - Tạo sản phẩm (chỉ admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (chỉ admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (chỉ admin)

### Giỏ hàng
- `GET /api/cart` - Lấy giỏ hàng của người dùng (cần xác thực)
- `POST /api/cart/add` - Thêm mục vào giỏ hàng (cần xác thực)

### Đơn hàng
- `GET /api/orders` - Lấy đơn hàng của người dùng (cần xác thực)
- `POST /api/orders` - Tạo đơn hàng từ giỏ hàng (cần xác thực)

## Cấu trúc Dự án

```
src/
├── cli/
│ ├── commands/
│ ├── utils/
│ └── index.js
├── server/
│ ├── handlers/
│ ├── routes/
│ ├── middleware/
│ └── server.js
├── data/ # File JSON
├── models/
├── utils/
├── config.js
├── app.js
└── ...
```

## Công nghệ Sử dụng

- Node.js >= 18
- Module tích hợp: fs, path, http, crypto, readline, events, stream, url, querystring
- Tùy chọn: nodemon, chalk