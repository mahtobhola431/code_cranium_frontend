// "use client";

// import { useEffect, useState } from "react";
// import { useCreateBlog } from "@/hooks/useBlog";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";
// import { useSelector } from "react-redux";
// import { RootState } from "@reduxjs/toolkit/query";

// export default function CreateBlog() {
//   const { mutate, isPending } = useCreateBlog();
//   const router = useRouter();

//   const [form, setForm] = useState({
//     title: "",
//     content: "",
//   });

//   const handleSubmit = (e: any) => {
//     e.preventDefault();

//     mutate(form, {
//       onSuccess: () => {
//         toast.success("Blog created 🚀");
//         router.push("/blogs");
//       },
//       onError: () => {
//         toast.error("Failed to create blog");
//       },
//     });
//   };

//   const { user } = useSelector((state: RootState) => state.auth);

// useEffect(() => {
//   if (!user) {
//     router.push("/auth");
//   }
// }, [user]);

//   return (
//     <div className="max-w-2xl mx-auto mt-10">
//       <h1 className="text-2xl font-bold mb-6">Create Blog</h1>

//       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//         <input
//           placeholder="Title"
//           className="p-3 border rounded"
//           onChange={(e) =>
//             setForm({ ...form, title: e.target.value })
//           }
//         />

//         <textarea
//           placeholder="Content"
//           className="p-3 border rounded h-40"
//           onChange={(e) =>
//             setForm({ ...form, content: e.target.value })
//           }
//         />

//         <button className="bg-blue-500 text-white p-3 rounded">
//           {isPending ? "Creating..." : "Publish Blog"}
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useCreateBlog } from "@/hooks/useBlog";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import BlogEditor from "@/components/BlogEditor";

// Fix the RootState import
interface RootState {
  auth: {
    user: any;
    token: string | null;
    isAuthenticated: boolean;
  };
}

export default function CreateBlog() {
  const { mutate, isPending } = useCreateBlog();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    content: "",
    excerpt: "",
    tags: [] as string[],
    coverImage: "",
  });

  const [tagInput, setTagInput] = useState("");

  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Please add a title");
      return;
    }

    if (!form.content.trim()) {
      toast.error("Please add content");
      return;
    }

    mutate(form, {
      onSuccess: () => {
        toast.success("Blog created successfully! 🚀");
        router.push("/blogs");
      },
      onError: (error: any) => {
        toast.error(error?.message || "Failed to create blog");
      },
    });
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm({
        ...form,
        tags: [...form.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setForm({
      ...form,
      tags: form.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 pb-10">
      <h1 className="text-3xl font-bold mb-6">Create New Blog Post</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Blog Title *
          </label>
          <input
            type="text"
            placeholder="Enter an amazing title..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        {/* Cover Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cover Image URL (optional)
          </label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            value={form.coverImage}
            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
          />
          {form.coverImage && (
            <div className="mt-3">
              <img
                src={form.coverImage}
                alt="Cover preview"
                className="max-h-48 rounded-lg object-cover border border-gray-200"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  toast.error("Invalid image URL");
                }}
              />
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags (optional)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add tags like: react, javascript, webdev"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Add
            </button>
          </div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-2 border border-blue-200"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-red-600 ml-1 text-blue-500"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Short Excerpt (optional)
          </label>
          <textarea
            placeholder="A brief summary of your blog post..."
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
          <p className="text-xs text-gray-500 mt-1">
            {form.excerpt.length}/500 characters
          </p>
        </div>

        {/* Rich Text Editor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Blog Content *
          </label>
          <BlogEditor
            content={form.content}
            onChange={(content) => setForm({ ...form, content })}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Publishing...
            </span>
          ) : (
            "Publish Blog"
          )}
        </button>
      </form>
    </div>
  );
}