"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllBlogsAPI,
  createBlogAPI,
  getSingleBlogAPI,
} from "@/services/blog.service";

export const useBlogs = () => {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: getAllBlogsAPI,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBlogAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
};

export const useSingleBlog = (id: string) => {
  return useQuery({
    queryKey: ["blog", id],
    queryFn: () => getSingleBlogAPI(id),
    enabled: !!id,
  });
};