"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  Post,
  PostPayload,
} from "@/lib/api";

// ─── Initial form state ───────────────────────────────────────────────────────
const EMPTY_FORM: PostPayload = { title: "", content: "", author: "" };

// ─── Helper: format date ──────────────────────────────────────────────────────
function formatDate(iso: string) {
  return new Date(iso).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<PostPayload>(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // ── Fetch posts on mount ──────────────────────────────────────────────────
  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    try {
      const res = await getPosts();
      setPosts(res.data);
    } catch {
      toast.error("❌ Không thể tải danh sách bài viết!");
    } finally {
      setLoading(false);
    }
  }

  // ── Handle form submit (create or update) ─────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim() || !form.author.trim()) {
      toast.error("⚠️ Vui lòng điền đầy đủ thông tin!");
      return;
    }

    setSubmitting(true);
    try {
      if (editingId !== null) {
        // UPDATE
        const res = await updatePost(editingId, form);
        setPosts((prev) =>
          prev.map((p) => (p.id === editingId ? res.data : p))
        );
        toast.success("✏️ Cập nhật bài viết thành công!");
        setEditingId(null);
      } else {
        // CREATE
        const res = await createPost(form);
        setPosts((prev) => [res.data, ...prev]);
        toast.success("✅ Thêm bài viết thành công!");
      }
      setForm(EMPTY_FORM);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error ?? "Lỗi không xác định";
      toast.error(`❌ ${msg}`);
    } finally {
      setSubmitting(false);
    }
  }

  // ── Handle edit button ────────────────────────────────────────────────────
  function handleEdit(post: Post) {
    setEditingId(post.id);
    setForm({ title: post.title, content: post.content, author: post.author });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ── Handle cancel edit ────────────────────────────────────────────────────
  function handleCancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  // ── Handle delete ─────────────────────────────────────────────────────────
  async function handleDelete(id: number) {
    if (!confirm("Bạn có chắc muốn xoá bài viết này?")) return;
    setDeletingId(id);
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success("🗑️ Xoá bài viết thành công!");
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error ?? "Lỗi không xác định";
      toast.error(`❌ ${msg}`);
    } finally {
      setDeletingId(null);
    }
  }

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* ── Navbar ──────────────────────────────────────────────────────────── */}
      <nav className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📝</span>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Fullstack Blog
            </span>
          </div>
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            ← Trang chủ
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
        {/* ── Form thêm / sửa bài viết ────────────────────────────────────── */}
        <section>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
            <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
              {editingId !== null ? (
                <>
                  <span className="text-yellow-400">✏️</span>
                  Sửa bài viết #{editingId}
                </>
              ) : (
                <>
                  <span>➕</span>
                  Thêm bài viết mới
                </>
              )}
            </h2>

            <form id="post-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="input-title"
                  className="block text-sm font-medium text-slate-300 mb-1"
                >
                  Tiêu đề
                </label>
                <input
                  id="input-title"
                  type="text"
                  placeholder="Nhập tiêu đề bài viết..."
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="input-content"
                  className="block text-sm font-medium text-slate-300 mb-1"
                >
                  Nội dung
                </label>
                <textarea
                  id="input-content"
                  rows={4}
                  placeholder="Nhập nội dung bài viết..."
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="input-author"
                  className="block text-sm font-medium text-slate-300 mb-1"
                >
                  Tác giả
                </label>
                <input
                  id="input-author"
                  type="text"
                  placeholder="Nhập tên tác giả..."
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  id="btn-submit"
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                    bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-400/40 hover:-translate-y-0.5"
                >
                  {submitting
                    ? "Đang xử lý..."
                    : editingId !== null
                    ? "💾 Lưu thay đổi"
                    : "➕ Thêm bài viết"}
                </button>

                {editingId !== null && (
                  <button
                    id="btn-cancel-edit"
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-6 py-3 rounded-xl font-semibold bg-slate-700 hover:bg-slate-600 text-slate-300 transition-all duration-200"
                  >
                    Huỷ
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* ── Danh sách bài viết ──────────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span>📋</span>
              Danh sách bài viết
              <span className="ml-2 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-medium">
                {posts.length}
              </span>
            </h2>
            <button
              id="btn-refresh"
              onClick={fetchPosts}
              disabled={loading}
              className="text-sm text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              {loading ? "⏳ Đang tải..." : "🔄 Làm mới"}
            </button>
          </div>

          {loading && posts.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <div className="text-4xl mb-3">⏳</div>
              <p>Đang tải dữ liệu...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 text-slate-500 rounded-2xl border border-dashed border-white/10">
              <div className="text-4xl mb-3">📭</div>
              <p>Chưa có bài viết nào. Hãy thêm bài viết đầu tiên!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.id}
                  id={`post-${post.id}`}
                  className={`rounded-2xl border p-5 transition-all duration-200 ${
                    editingId === post.id
                      ? "border-yellow-400/50 bg-yellow-400/5"
                      : "border-white/10 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-slate-500 font-mono">
                          #{post.id}
                        </span>
                        {editingId === post.id && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/30">
                            Đang sửa
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-white mb-1 truncate">
                        {post.title}
                      </h3>

                      <p className="text-slate-400 text-sm leading-relaxed mb-3 line-clamp-2">
                        {post.content}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <span>👤</span>
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <span>🕐</span>
                          {formatDate(post.updatedAt ?? post.createdAt)}
                          {post.updatedAt && (
                            <span className="text-yellow-500/70">(đã sửa)</span>
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        id={`btn-edit-${post.id}`}
                        onClick={() => handleEdit(post)}
                        disabled={deletingId === post.id}
                        className="px-3 py-1.5 text-xs rounded-lg bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border border-yellow-400/30 transition-all duration-200 font-medium disabled:opacity-50"
                      >
                        ✏️ Sửa
                      </button>
                      <button
                        id={`btn-delete-${post.id}`}
                        onClick={() => handleDelete(post.id)}
                        disabled={deletingId === post.id}
                        className="px-3 py-1.5 text-xs rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-400/30 transition-all duration-200 font-medium disabled:opacity-50"
                      >
                        {deletingId === post.id ? "⏳..." : "🗑️ Xoá"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
