import Blog from "./Blog";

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

interface BlogsPropsType {
  filteredPosts: BlogPost[];
  hasMore: boolean;
  loadMorePosts: () => void;
  isLoading: boolean;
}

export default function Blogs({
  filteredPosts,
  hasMore,
  loadMorePosts,
  isLoading,
}: BlogsPropsType) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post, index) => (
          <Blog
            post={post}
            key={index}
          />
        ))}
      </div>

      {/* Show more button */}
      {hasMore && (
        <div className="text-center mt-12">
          <button
            onClick={loadMorePosts}
            disabled={isLoading}
            className="cursor-pointer bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                در حال بارگذاری
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </>
            ) : (
              <>
                بارگذاری مطالب بیشتر
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
