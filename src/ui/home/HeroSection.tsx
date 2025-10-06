import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="text-center">
      <div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          ربات هوشمند پاسخگویی به مشتریان
          <span className="block text-accent mt-2">
            تجربه‌ای جدید در فروش آنلاین
          </span>
        </h1>

        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          با استفاده از هوتی بات، به صورت ۲۴ ساعته به مشتریان آنلاین شاپ خود
          پاسخ دهید و تجربه خرید بهتری برای آنها ایجاد کنید
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-16">
        <Link
          href="/pricing"
          className="bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          خرید اشتراک
        </Link>
        <Link
          href="/about"
          className=" border border-accent text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white transition-colors"
        >
          اطلاعات بیشتر
        </Link>
      </div>
    </section>
  );
}
