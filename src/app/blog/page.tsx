"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/layouts/Navbar/Navbar";
import Footer from "@/layouts/Footer";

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

const initialBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: "چگونه چت بات می‌تواند فروش آنلاین شما را افزایش دهد",
    description:
      "در این مقاله به بررسی تاثیر استفاده از چت بات هوشمند در افزایش نرخ تبدیل و بهبود تجربه مشتری می‌پردازیم و راهکارهای عملی ارائه می‌دهیم.",
    image: "https://picsum.photos/600/400?random=1",
    date: "۱۴۰۲/۱۰/۱۵",
    readTime: "۵ دقیقه",
    category: "فروش آنلاین",
    author: "امیرحسین",
    authorImage: "https://picsum.photos/100/100?random=10",
  },
  {
    id: 2,
    title: "۱۰ ویژگی ضروری برای یک چت بات فروشگاهی",
    description:
      "با مهمترین ویژگی‌هایی که یک چت بات فروشگاهی باید داشته باشد آشنا شوید و کسب و کار خود را متحول کنید.",
    image: "https://picsum.photos/600/400?random=2",
    date: "۱۴۰۲/۱۰/۱۲",
    readTime: "۷ دقیقه",
    category: "امکانات",
    author: "سارا محمدی",
    authorImage: "https://picsum.photos/100/100?random=11",
  },
  {
    id: 3,
    title: "هوش مصنوعی و آینده تجارت الکترونیک",
    description:
      "نقش هوش مصنوعی در تحول صنعت تجارت الکترونیک و چگونه می‌توانید از این فناوری بهره ببرید.",
    image: "https://picsum.photos/600/400?random=3",
    date: "۱۴۰۲/۱۰/۱۰",
    readTime: "۸ دقیقه",
    category: "هوش مصنوعی",
    author: "رضا کریمی",
    authorImage: "https://picsum.photos/100/100?random=12",
  },
  {
    id: 4,
    title: "راهنمای جامع انتخاب چت بات مناسب برای کسب و کار",
    description:
      "معیارهای مهم در انتخاب چت بات مناسب برای کسب و کار خود را بشناسید و بهترین تصمیم را بگیرید.",
    image: "https://picsum.photos/600/400?random=4",
    date: "۱۴۰۲/۱۰/۰۸",
    readTime: "۶ دقیقه",
    category: "راهنمایی",
    author: "مریم حسینی",
    authorImage: "https://picsum.photos/100/100?random=13",
  },
  {
    id: 5,
    title: "تجربه کاربری بهتر با چت بات هوشمند",
    description:
      "چگونه چت بات می‌تواند تجربه کاربری را بهبود بخشد و رضایت مشتریان را افزایش دهد.",
    image: "https://picsum.photos/600/400?random=5",
    date: "۱۴۰۲/۱۰/۰۵",
    readTime: "۴ دقیقه",
    category: "تجربه کاربری",
    author: "علی نوری",
    authorImage: "https://picsum.photos/100/100?random=14",
  },
  {
    id: 6,
    title: "بهینه‌سازی چت بات برای موبایل",
    description:
      "راهکارهای بهینه‌سازی چت بات برای کاربران موبایل و افزایش تعامل در دستگاه‌های همراه.",
    image: "https://picsum.photos/600/400?random=6",
    date: "۱۴۰۲/۱۰/۰۳",
    readTime: "۵ دقیقه",
    category: "موبایل",
    author: "فاطمه زاهدی",
    authorImage: "https://picsum.photos/100/100?random=15",
  },
  {
    id: 7,
    title: "امنیت در چت بات‌های هوشمند",
    description:
      "راهکارهای امنیتی برای محافظت از داده‌های کاربران در چت بات‌های هوشمند.",
    image: "https://picsum.photos/600/400?random=7",
    date: "۱۴۰۲/۱۰/۰۱",
    readTime: "۶ دقیقه",
    category: "امنیت",
    author: "محمد رضایی",
    authorImage: "https://picsum.photos/100/100?random=16",
  },
  {
    id: 8,
    title: "تحلیل عملکرد چت بات با هوش مصنوعی",
    description:
      "چگونه با استفاده از هوش مصنوعی عملکرد چت بات خود را تحلیل و بهبود دهید.",
    image: "https://picsum.photos/600/400?random=8",
    date: "۱۴۰۲/۰۹/۲۸",
    readTime: "۷ دقیقه",
    category: "تحلیل داده",
    author: "نازنین جعفری",
    authorImage: "https://picsum.photos/100/100?random=17",
  },
];

const additionalPosts: BlogPost[] = [
  {
    id: 9,
    title: "پیاده‌سازی چت بات در وبسایت وردپرس",
    description:
      "آموزش کامل پیاده‌سازی چت بات هوشمند در وبسایت‌های وردپرسی با استفاده از پلاگین‌های رایگان.",
    image: "https://picsum.photos/600/400?random=9",
    date: "۱۴۰۲/۰۹/۲۵",
    readTime: "۵ دقیقه",
    category: "آموزش",
    author: "حسین احمدی",
    authorImage: "https://picsum.photos/100/100?random=18",
  },
  {
    id: 10,
    title: "مقایسه چت بات‌های ایرانی و خارجی",
    description:
      "بررسی مزایا و معایب چت بات‌های داخلی در مقایسه با نمونه‌های خارجی و انتخاب بهترین گزینه.",
    image: "https://picsum.photos/600/400?random=10",
    date: "۱۴۰۲/۰۹/۲۰",
    readTime: "۸ دقیقه",
    category: "مقایسه",
    author: "لیلا رضوی",
    authorImage: "https://picsum.photos/100/100?random=19",
  },
  {
    id: 11,
    title: "چت بات و سئو: چگونه رتبه سایت را بهبود دهیم",
    description:
      "تاثیر استفاده از چت بات بر روی سئو سایت و راهکارهای بهینه‌سازی برای موتورهای جستجو.",
    image: "https://picsum.photos/600/400?random=11",
    date: "۱۴۰۲/۰۹/۱۵",
    readTime: "۶ دقیقه",
    category: "سئو",
    author: "محمدجواد",
    authorImage: "https://picsum.photos/100/100?random=20",
  },
];

const categories = [
  "همه مقالات",
  "فروش آنلاین",
  "هوش مصنوعی",
  "تجربه کاربری",
  "امنیت",
  "موبایل",
  "تحلیل داده",
  "آموزش",
  "مقایسه",
  "سئو",
];

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [filteredPosts, setFilteredPosts] =
    useState<BlogPost[]>(initialBlogPosts);
  const [selectedCategory, setSelectedCategory] = useState("همه مقالات");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Filter blogs by category
  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);

    if (category === "همه مقالات") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) => post.category === category);
      setFilteredPosts(filtered);
    }
  };

  // Search in blogs
  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      if (selectedCategory === "همه مقالات") {
        setFilteredPosts(posts);
      } else {
        const filtered = posts.filter(
          (post) => post.category === selectedCategory
        );
        setFilteredPosts(filtered);
      }
    } else {
      // Search in title | description | categoriy | author
      const searchResults = posts.filter(
        (post) =>
          post.title.includes(query) ||
          post.description.includes(query) ||
          post.category.includes(query) ||
          post.author.includes(query)
      );
      setFilteredPosts(searchResults);
    }
  };

  // Load more
  const loadMorePosts = () => {
    setIsLoading(true);

    // Delay
    setTimeout(() => {
      const newPosts = [...posts, ...additionalPosts.slice(0, 3)];

      setPosts(newPosts);

      // Update filtered list
      if (selectedCategory === "همه مقالات") {
        setFilteredPosts(newPosts);
      } else {
        const filtered = newPosts.filter(
          (post) => post.category === selectedCategory
        );
        setFilteredPosts(filtered);
      }

      setIsLoading(false);

      // Disable button when all of blogs are loaded
      if (newPosts.length >= initialBlogPosts.length + additionalPosts.length) {
        setHasMore(false);
      }
    }, 1000);
  };

  // Initialize
  useEffect(() => {
    setFilteredPosts(initialBlogPosts);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 my-4">
              وبلاگ هوتی بات
            </h1>
            <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto">
              جدیدترین مقالات و راهنمایی‌ها در زمینه چت بات هوشمند و فروش آنلاین
            </p>
          </div>
        </div>
      </div>

      {/* Search Box */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="جستجو در مقالات..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => handleCategoryFilter(category)}
                className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-accent text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              مقاله‌ای یافت نشد
            </h3>
            <p className="text-gray-500">
              لطفاً عبارت جستجوی خود را تغییر دهید یا فیلترها را بازنشانی کنید.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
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
                        <span className="text-sm text-gray-600">
                          {post.author}
                        </span>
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
        )}
      </div>

      <Footer />
    </div>
  );
}
