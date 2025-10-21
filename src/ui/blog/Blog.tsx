import Link from "next/link";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  authorImage: string;
}
interface BlogPropsType {
  post: BlogPost;
}

export default function Blog({ post }: BlogPropsType) {
  return (
    <article
      key={post.id}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Cover */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="size-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white text-accent text-xs px-3 py-1 rounded-full font-medium">
            {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between">
        {/* Metadata */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 line-clamp-1 leading-tight">
          {post.title}
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-2 mb-4">
          {post.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img
                src={post.authorImage}
                alt={post.author}
                className="size-full object-cover"
              />
            </div>
            <span className="text-sm text-gray-600">{post.author}</span>
          </div>

          <Link
            href={`/blog/${post.id}`}
            className="flex items-center gap-1 text-accent hover:text-accent/80 text-sm font-semibold transition-colors group"
          >
            ادامه مطلب
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
