export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to CodeCranium 🚀
      </h1>

      <p className="text-gray-600 text-lg mb-8">
        Learn coding, share knowledge, and grow together.
      </p>

      <div className="flex gap-4">
        <a
          href="/blogs"
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Explore Blogs
        </a>

    
      </div>
    </div>
  );
}