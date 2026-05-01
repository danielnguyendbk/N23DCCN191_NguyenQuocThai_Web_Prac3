const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Logger middleware – log every request method + URL
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ─── In-memory data store ─────────────────────────────────────────────────────
let posts = [
  {
    id: 1,
    title: "Bài viết đầu tiên",
    content: "Nội dung bài viết đầu tiên.",
    author: "Admin",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Giới thiệu NextJS",
    content: "NextJS là framework React mạnh mẽ với App Router.",
    author: "Dev",
    createdAt: new Date().toISOString(),
  },
];
let nextId = 3;

// ─── Routes ──────────────────────────────────────────────────────────────────

// GET /api/posts – lấy danh sách bài viết
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// POST /api/posts – tạo bài viết mới
app.post("/api/posts", (req, res) => {
  console.log("[POST] req.body:", req.body);

  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({
      error: "Thiếu dữ liệu: title, content và author là bắt buộc.",
    });
  }

  const newPost = {
    id: nextId++,
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    createdAt: new Date().toISOString(),
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /api/posts/:id – cập nhật bài viết
app.put("/api/posts/:id", (req, res) => {
  console.log("[PUT] req.body:", req.body);

  const id = parseInt(req.params.id, 10);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Không tìm thấy bài viết id=${id}` });
  }

  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({
      error: "Thiếu dữ liệu: title, content và author là bắt buộc.",
    });
  }

  posts[index] = {
    ...posts[index],
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    updatedAt: new Date().toISOString(),
  };

  res.json(posts[index]);
});

// DELETE /api/posts/:id – xoá bài viết
app.delete("/api/posts/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Không tìm thấy bài viết id=${id}` });
  }

  const deleted = posts.splice(index, 1)[0];
  res.json({ message: "Xoá thành công", post: deleted });
});

// ─── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Backend đang chạy tại http://localhost:${PORT}`);
});
