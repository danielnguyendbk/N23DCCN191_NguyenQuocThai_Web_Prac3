import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt?: string;
}

export interface PostPayload {
  title: string;
  content: string;
  author: string;
}

// Lấy danh sách bài viết
export const getPosts = () => api.get<Post[]>("/api/posts");

// Tạo bài viết mới
export const createPost = (data: PostPayload) =>
  api.post<Post>("/api/posts", data);

// Cập nhật bài viết
export const updatePost = (id: number, data: PostPayload) =>
  api.put<Post>(`/api/posts/${id}`, data);

// Xoá bài viết
export const deletePost = (id: number) =>
  api.delete(`/api/posts/${id}`);
