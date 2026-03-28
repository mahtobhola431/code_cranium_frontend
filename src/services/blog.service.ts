import { api } from "./api";

export const createBlogAPI = async (data: any) => {
  const res = await api.post("/blogs", data);
  return res.data;
};

export const getAllBlogsAPI = async () => {
  const res = await api.get("/blogs");
  return res.data;
};

export const getSingleBlogAPI = async (id: string) => {
  const res = await api.get(`/blogs/${id}`);
  return res.data;
};