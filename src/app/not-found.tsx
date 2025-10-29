// app/not-found.tsx
import { Metadata } from "next";
import Link from "next/link";
import { HiOutlineHome } from "react-icons/hi";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد - ۴۰۴",
  description: "صفحه مورد نظر شما یافت نشد.",
};

export default function NotFound() {
  return (
    <div className="flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center mt-8">
        {/* Animation */}
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="size-32 bg-accent/40 rounded-full flex items-center justify-center mx-auto relative">
              <div className="size-24 bg-accent/60 rounded-full flex items-center justify-center">
                <div className="size-16 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">۴۰۴</span>
                </div>
              </div>

              {/* Pulse effects */}
              <div className="absolute inset-0 border-4 border-accent/40 rounded-full animate-ping"></div>
              <div className="absolute inset-0 border-2 border-accent/50 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Error message */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
            صفحه مورد نظر پیدا نشد!
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-2">
            متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد، حذف شده یا آدرس آن
            تغییر کرده است.
          </p>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block">
            <p className="text-yellow-800 text-sm">
              بررسی کنید که آدرس را به درستی وارد کرده باشید.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <Link
          href="/"
          className="w-max mx-auto bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors duration-200 flex items-center gap-2"
        >
          <HiOutlineHome className="text-sm sm:text-base size-5" />
          بازگشت به صفحه اصلی
        </Link>

        {/* Useful links */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm mb-4">صفحات پرکاربرد:</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/"
              className="text-accent hover:text-indigo-800 text-sm transition-colors"
            >
              خانه
            </Link>
            <Link
              href="/about"
              className="text-accent hover:text-indigo-800 text-sm transition-colors"
            >
              درباره ما
            </Link>
            <Link
              href="/blog"
              className="text-accent hover:text-indigo-800 text-sm transition-colors"
            >
              وبلاگ
            </Link>
            <Link
              href="/pricing"
              className="text-accent hover:text-indigo-800 text-sm transition-colors"
            >
              خرید اشتراک
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
