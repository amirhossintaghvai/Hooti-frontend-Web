import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/layouts/Footer";

interface BlogPost {
  id: number;
  title: string;
  content: string;
  description: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  authorImage: string;
  tags: string[];
}

async function getBlogPost(id: number): Promise<BlogPost | null> {
  try {
    const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }
}

async function getRelatedPosts(
  category: string,
  currentId: number
): Promise<BlogPost[]> {
  try {
    const res = await fetch(
      `http://localhost:3000/api/blog/related?category=${category}&exclude=${currentId}`
    );

    if (!res.ok) {
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching related posts:", error);
    return [];
  }
}

// Component for blog styling
function BlogContent({ content }: { content: string }) {
  return (
    <div className="blog-content">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  const postId = parseInt(params.id);

  if (isNaN(postId)) {
    notFound();
  }

  const post = await getBlogPost(postId);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.category, post.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/blog"
              className="flex items-center gap-2 text-gray-600 hover:text-accent transition-colors"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              بازگشت به وبلاگ
            </Link>

            <Link
              href="/"
              className="text-lg font-bold text-accent"
            >
              هوتی بات
            </Link>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Category */}
            <div className="flex items-center justify-between mb-4">
              <span className="bg-accent text-white text-sm px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-gray-500">{post.date}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {post.description}
            </p>

            {/* Meta Info */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src={post.authorImage}
                    alt={post.author}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {post.author}
                  </div>
                  <div className="text-sm text-gray-500">نویسنده</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500">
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
                  زمان مطالعه: {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Image */}
              <div className="rounded-2xl overflow-hidden mb-8">
                <img
                  src={post.image}
                  alt={post.title}
                  width={800}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Article Body */}
              <article className="prose prose-lg max-w-none">
                <BlogContent content={post.content} />
              </article>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    برچسب‌ها
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Bio */}
              <div className="mt-12 bg-gray-50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      درباره نویسنده
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {post.author} متخصص در زمینه چت بات‌های هوشمند و هوش
                      مصنوعی با سابقه کاری درخشان در توسعه راهکارهای نوآورانه
                      برای کسب‌وکارها.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="sticky top-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    مقالات مرتبط
                  </h3>
                  <div className="space-y-4">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/${relatedPost.id}`}
                        className="block group"
                      >
                        <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-accent transition-colors">
                          <h4 className="font-semibold text-gray-900 group-hover:text-accent transition-colors line-clamp-2 mb-2">
                            {relatedPost.title}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {relatedPost.date}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
