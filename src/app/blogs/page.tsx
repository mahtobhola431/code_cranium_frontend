"use client";

import { useBlogs } from "@/hooks/useBlog";
import Link from "next/link";

export default function BlogsPage() {
  const { data: blogs, isLoading } = useBlogs();
  console.log("the blogs data is",blogs);
  

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-6">
      <h1 className="text-3xl font-bold">All Blogs</h1>

      {blogs?.map((blog: any) => (
        <Link key={blog._id} href={`/blogs/${blog._id}`}>
          <div className="p-5 border rounded-lg hover:shadow-md cursor-pointer">
            <h2 className="text-xl font-semibold">{blog.title}</h2>
            <p className="text-gray-600 line-clamp-2">
              {blog.content}
            </p>
            <p className="text-sm text-gray-400 mt-2">
              By {blog.author?.name}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}