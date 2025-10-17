"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  HiChevronLeft,
  HiChevronRight,
  HiOutlineCalendar,
  HiOutlineClock,
} from "react-icons/hi";
import { useRef } from "react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "چگونه چت بات می‌تواند فروش آنلاین شما را افزایش دهد",
    description:
      "در این مقاله به بررسی تاثیر استفاده از چت بات هوشمند در افزایش نرخ تبدیل و بهبود تجربه مشتری می‌پردازیم و راهکارهای عملی ارائه می‌دهیم.",
    image: "https://picsum.photos/400/300?random=1&blur=1",
    date: "۱۴۰۲/۱۰/۱۵",
    readTime: "۵ دقیقه",
    category: "فروش آنلاین",
  },
  {
    id: 2,
    title: "۱۰ ویژگی ضروری برای یک چت بات فروشگاهی",
    description:
      "با مهمترین ویژگی‌هایی که یک چت بات فروشگاهی باید داشته باشد آشنا شوید و کسب و کار خود را متحول کنید.",
    image: "https://picsum.photos/400/300?random=2",
    date: "۱۴۰۲/۱۰/۱۲",
    readTime: "۷ دقیقه",
    category: "امکانات",
  },
  {
    id: 3,
    title: "هوش مصنوعی و آینده تجارت الکترونیک",
    description:
      "نقش هوش مصنوعی در تحول صنعت تجارت الکترونیک و چگونه می‌توانید از این فناوری بهره ببرید.",
    image: "https://picsum.photos/400/300?random=3&grayscale",
    date: "۱۴۰۲/۱۰/۱۰",
    readTime: "۸ دقیقه",
    category: "هوش مصنوعی",
  },
  {
    id: 4,
    title: "راهنمای جامع انتخاب چت بات مناسب برای کسب و کار",
    description:
      "معیارهای مهم در انتخاب چت بات مناسب برای کسب و کار خود را بشناسید و بهترین تصمیم را بگیرید.",
    image: "https://picsum.photos/400/300?random=4",
    date: "۱۴۰۲/۱۰/۰۸",
    readTime: "۶ دقیقه",
    category: "راهنمایی",
  },
  {
    id: 5,
    title: "تجربه کاربری بهتر با چت بات هوشمند",
    description:
      "چگونه چت بات می‌تواند تجربه کاربری را بهبود بخشد و رضایت مشتریان را افزایش دهد.",
    image: "https://picsum.photos/400/300?random=5&blur=2",
    date: "۱۴۰۲/۱۰/۰۵",
    readTime: "۴ دقیقه",
    category: "تجربه کاربری",
  },
  {
    id: 6,
    title: "بهینه‌سازی چت بات برای موبایل",
    description:
      "راهکارهای بهینه‌سازی چت بات برای کاربران موبایل و افزایش تعامل در دستگاه‌های همراه.",
    image: "https://picsum.photos/400/300?random=6",
    date: "۱۴۰۲/۱۰/۰۳",
    readTime: "۵ دقیقه",
    category: "موبایل",
  },
];

const LatestBlogs = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="mt-28 py-8 bg-white rounded-xl shadow-lg">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-4 md:8">
          <div className="flex justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                آخرین مقالات
              </h2>
              <p className="hidden md:block text-gray-600">
                جدیدترین مطالب آموزشی و تحلیلی در زمینه چت بات و فروش آنلاین
              </p>
            </div>
            <div className="hidden md:block">
              <Link
                href="/blog"
                className="flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-colors"
              >
                مشاهده همه مقالات
                <HiChevronLeft className="w-4 h-4" />
              </Link>
              {/* Navigation buttons */}
              <div className="flex justify-end gap-4 mt-4">
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="cursor-pointer w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
                >
                  <HiChevronRight className="w-6 h-6 text-accent" />
                </button>
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  className="cursor-pointer w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
                >
                  <HiChevronLeft className="w-6 h-6 text-accent" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            pagination={{
              clickable: true,
              el: ".swiper-pagination",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
            }}
            className="blog-swiper"
          >
            {blogPosts.map((post) => (
              <SwiperSlide key={post.id}>
                <div className="border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="flex flex-col md:flex-row h-full">
                    {/* Right image */}
                    <div className="w-full md:w-2/5">
                      <div className="w-full h-48 md:h-full relative overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="size-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-white text-accent text-xs px-2 py-1 rounded-full font-medium">
                            {post.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Left content */}
                    <div className="md:w-3/5 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <HiOutlineCalendar className="size-4" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <HiOutlineClock className="size-4" />
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 leading-relaxed">
                          {post.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                          {post.description}
                        </p>
                      </div>

                      <Link
                        href={`/blog/${post.id}`}
                        className="flex items-center gap-2 text-accent hover:text-accent/80 text-sm font-semibold transition-colors group"
                      >
                        ادامه مطلب
                        <HiChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination */}
          <div className="swiper-pagination !relative !mt-6 !bottom-0"></div>

          {/* Mobile navigation buttons */}
          <div className="flex md:hidden justify-center gap-4 mt-4">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="cursor-pointer w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <HiChevronRight className="w-6 h-6 text-accent" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="cursor-pointer w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <HiChevronLeft className="w-6 h-6 text-accent" />
            </button>
          </div>
        </div>

        {/* All blogs mobile */}
        <div className="flex md:hidden justify-center mt-4">
          <Link
            href="/blog"
            className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors flex items-center gap-2"
          >
            مشاهده همه مقالات
            <HiChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <style
        jsx
        global
      >{`
        .blog-swiper {
          padding: 10px 5px 24px;
        }

        .swiper-pagination {
          z-index: 1;
        }

        .swiper-pagination-bullet {
          background: #d1d5db;
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background: var(--color-accent);
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
};

export default LatestBlogs;
