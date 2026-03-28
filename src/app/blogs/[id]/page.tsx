
// "use client";

// import { useParams } from "next/navigation";
// import { useSingleBlog } from "@/hooks/useBlog";

// export default function BlogDetail() {
//   const params = useParams();
//   const { data: blog, isLoading } = useSingleBlog(params.id as string);

//   if (isLoading) return <div className="text-center p-8">Loading...</div>;

//   if (!blog) return <div className="text-center p-8">Blog not found</div>;

//   return (
//     <article className="max-w-3xl mx-auto mt-10 px-4">
//       <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>

//       {/* Author Section - Now properly populated */}
//       <div className="flex items-center gap-3 mb-8 pb-4 border-b">
//         <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
//           {blog.author?.name?.charAt(0).toUpperCase()}
//         </div>
//         <div>
//           <p className="font-semibold">By {blog.author?.name || "Anonymous"}</p>
//           <p className="text-sm text-gray-500">
//             {new Date(blog.createdAt).toLocaleDateString()}
//           </p>
//         </div>
//       </div>

//       {/* Tags */}
//       {blog.tags && blog.tags.length > 0 && (
//         <div className="flex gap-2 mb-6">
//           {blog.tags.map((tag: string) => (
//             <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
//               #{tag}
//             </span>
//           ))}
//         </div>
//       )}

//       {/* Content */}
//       <div className="prose max-w-none">
//         {blog.content.split('\n').map((paragraph: string, i: number) => (
//           <p key={i} className="mb-4 text-gray-700 leading-relaxed">
//             {paragraph}
//           </p>
//         ))}
//       </div>

//       {/* Metadata */}
//       <div className="mt-8 pt-4 border-t flex gap-4 text-sm text-gray-500">
//         <span>👁️ {blog.views} views</span>
//         <span>❤️ {blog.likes?.length || 0} likes</span>
//       </div>
//     </article>
//   );
// }

// src/app/blogs/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useSingleBlog } from "@/hooks/useBlog";
import DOMPurify from "dompurify";

export default function BlogDetail() {
  const params = useParams();
  const { data: blog, isLoading } = useSingleBlog(params.id as string);

  if (isLoading) return <div className="text-center p-8">Loading...</div>;

  if (!blog) return <div className="text-center p-8">Blog not found</div>;

  // Sanitize HTML content
  const sanitizedContent = DOMPurify.sanitize(blog.content);

  return (
    <article className="max-w-3xl mx-auto mt-10 px-4 pb-10">
      {blog.coverImage && (
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-[400px] object-cover rounded-xl mb-8"
        />
      )}

      <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>

      <div className="flex items-center gap-3 mb-8 pb-4 border-b">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
          {blog.author?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold">By {blog.author?.name}</p>
          <p className="text-sm text-gray-500">
            {new Date(blog.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {blog.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Render HTML content safely */}
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: sanitizedContent }}
      />

      <div className="mt-8 pt-4 border-t flex gap-4 text-sm text-gray-500">
        <span>👁️ {blog.views || 0} views</span>
        <span>❤️ {blog.likes?.length || 0} likes</span>
      </div>
    </article>
  );
}