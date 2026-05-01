# Fullstack Blog – Lab 3

> **NextJS App Router + Express REST API** | PTIT – Web Development Lab 3

---

## 🎯 Mục tiêu Lab

Xây dựng ứng dụng fullstack hoàn chỉnh:

- **Backend**: Express.js REST API (port 5000) với in-memory data store
- **Frontend**: Next.js 15 App Router + TypeScript + Tailwind CSS (port 3000)
- **Tích hợp**: Axios gọi API, react-hot-toast thông báo kết quả
- **CRUD đầy đủ**: GET · POST · PUT · DELETE bài viết

---

## 🛠️ Công nghệ sử dụng

| Layer     | Công nghệ                          |
|-----------|------------------------------------|
| Backend   | Node.js, Express 5, CORS, dotenv   |
| Frontend  | Next.js 15, TypeScript, Tailwind   |
| HTTP      | Axios                              |
| Notify    | react-hot-toast                    |
| Dev Tool  | PowerShell / curl để test API      |

---

## 📁 Cấu trúc project

```
fullstack-blog/
├── .gitignore
├── README.md
├── backend/
│   ├── .env
│   ├── package.json
│   └── server.js          ← Express API server
└── frontend/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.ts
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx     ← Root layout + Toaster
    │   ├── page.tsx       ← Trang chủ
    │   └── posts/
    │       └── page.tsx   ← Trang quản lý bài viết
    └── lib/
        └── api.ts         ← Axios client + types
```

---

## 📸 Demo Screenshots

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
---

## 🚀 Cách chạy project

### 1. Chạy Backend (port 5000)

```powershell
cd backend
npm install        # nếu chưa cài
node server.js
```

Output kỳ vọng:
```
✅ Backend đang chạy tại http://localhost:5000
```

### 2. Chạy Frontend (port 3000)

Mở terminal mới:

```powershell
cd frontend
npm install        # nếu chưa cài
npm run dev
```

Mở trình duyệt: **http://localhost:3000/posts**

---

## 🔌 API Endpoints

| Method | Endpoint           | Mô tả                  | Body (JSON)                         |
|--------|--------------------|------------------------|--------------------------------------|
| GET    | `/api/posts`       | Lấy danh sách bài viết | —                                    |
| POST   | `/api/posts`       | Tạo bài viết mới       | `{ title, content, author }`         |
| PUT    | `/api/posts/:id`   | Cập nhật bài viết      | `{ title, content, author }`         |
| DELETE | `/api/posts/:id`   | Xoá bài viết           | —                                    |

### Error responses

| Status | Trường hợp                             |
|--------|----------------------------------------|
| 400    | Thiếu `title`, `content` hoặc `author`|
| 404    | `id` không tồn tại khi PUT/DELETE      |

---

## 🧪 Cách test Backend bằng PowerShell

### GET – Lấy danh sách bài viết

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/posts" -Method GET | ConvertTo-Json -Depth 5
```

### POST – Tạo bài viết mới

```powershell
$body = @{
    title   = "Bài viết mới"
    content = "Nội dung bài viết"
    author  = "Nguyễn Văn A"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/posts" -Method POST -Body $body -ContentType "application/json" | ConvertTo-Json
```

### PUT – Sửa bài viết (id = 1)

```powershell
$body = @{
    title   = "Tiêu đề đã sửa"
    content = "Nội dung mới"
    author  = "Editor"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/posts/1" -Method PUT -Body $body -ContentType "application/json" | ConvertTo-Json
```

### DELETE – Xoá bài viết (id = 1)

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/posts/1" -Method DELETE | ConvertTo-Json
```

### Test lỗi 400 (thiếu dữ liệu)

```powershell
$body = @{ title = "Chỉ có title" } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri "http://localhost:5000/api/posts" -Method POST -Body $body -ContentType "application/json"
} catch {
    $_.Exception.Response.StatusCode.value__  # 400
    $_.ErrorDetails.Message
}
```

### Test lỗi 404 (id không tồn tại)

```powershell
try {
    Invoke-RestMethod -Uri "http://localhost:5000/api/posts/999" -Method DELETE
} catch {
    $_.Exception.Response.StatusCode.value__  # 404
    $_.ErrorDetails.Message
}
```

---

## 🌐 Cách test Frontend bằng trình duyệt

1. Mở **http://localhost:3000/posts**
2. ✅ Kiểm tra danh sách bài viết hiển thị
3. ✅ Điền form (Title, Content, Author) → bấm **Thêm bài viết**  
   → Toast xanh "Thêm thành công", danh sách cập nhật ngay
4. ✅ Bấm **✏️ Sửa** trên một bài → form điền sẵn dữ liệu  
   → Sửa nội dung → bấm **Lưu thay đổi**  
   → Toast "Cập nhật thành công"
5. ✅ Bấm **🗑️ Xoá** → xác nhận → bài viết biến mất  
   → Toast đỏ "Xoá thành công"
6. ✅ Mở DevTools (F12) → tab **Network** → kiểm tra:
   - GET `http://localhost:5000/api/posts` khi load trang
   - POST khi thêm bài viết
   - PUT khi sửa bài viết
   - DELETE khi xoá bài viết
7. ✅ Tab **Console** → không có lỗi đỏ, không có lỗi CORS

---

## 🔍 Kiểm tra port đang dùng (Windows)

```powershell
# Kiểm tra port 5000
netstat -ano | findstr :5000

# Kiểm tra port 3000
netstat -ano | findstr :3000

# Kill process theo PID (thay XXXXX bằng PID thực)
taskkill /PID XXXXX /F
```

---

## 📝 Danh sách commit

| Commit | Message                                                  |
|--------|----------------------------------------------------------|
| 1      | `chore: initialize express backend with posts API`       |
| 2      | `feat: build nextjs posts page and connect api`          |
| 3      | `feat: add create delete update post interactions`       |
| 4      | `docs: add lab setup and testing guide`                  |
| 5      | `test: verify fullstack integration workflow`            |

---

## ✅ Checklist trước khi nộp bài

### Backend
- [x] `GET /api/posts` trả về mảng JSON
- [x] `POST /api/posts` tạo bài mới, log `req.body`
- [x] `PUT /api/posts/:id` cập nhật bài viết
- [x] `DELETE /api/posts/:id` xoá bài viết
- [x] 400 khi thiếu `title / content / author`
- [x] 404 khi `id` không tồn tại
- [x] CORS cho phép `http://localhost:3000`
- [x] Logger middleware log `method + URL`

### Frontend
- [x] Trang `/posts` load và hiển thị danh sách
- [x] Form có 3 field: title, content, author
- [x] Thêm bài viết không cần F5
- [x] Sửa bài viết inline, form điền sẵn
- [x] Xoá bài viết không cần F5
- [x] Toast thành công / thất bại
- [x] Không có lỗi CORS trong Console
- [x] Không có lỗi đỏ trong Console
- [x] Axios gọi đúng `http://localhost:5000`

### Code quality
- [x] TypeScript interface `Post` và `PostPayload`
- [x] Error handling khi API fail
- [x] Loading state hiển thị khi fetch
- [x] Unique ID cho mọi form element

---

## 👤 Thông tin

- **Môn học**: Web Development
- **Lab**: Lab 3 – Fullstack Integration
- **Stack**: NextJS + Express
