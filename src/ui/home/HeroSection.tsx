import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="mt-8 text-center">
      <div>
        <h1 className="text-2xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          ربات <span className="hidden sm:inline">هوشمند</span> پاسخگویی به
          مشتریان
          <span className="block text-accent mt-2">
            تجربه‌ای جدید در فروش{" "}
            <span className="hidden sm:inline">آنلاین</span>
          </span>
        </h1>

        <p className="text-base md:text-xl text-gray-600 mb-12 leading-relaxed">
          با استفاده از هوتی بات، به صورت ۲۴ ساعته به مشتریان آنلاین شاپ خود
          پاسخ دهید و تجربه خرید بهتری برای آنها ایجاد کنید
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-16">
        <Link
          href="/pricing"
          className="w-full max-w-60 bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent/80 transition-colors"
        >
          خرید اشتراک
        </Link>
        <Link
          href="/about"
          className="w-full max-w-60  border border-accent text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white transition-colors"
        >
          اطلاعات بیشتر
        </Link>
      </div>
    </section>
  );
}
