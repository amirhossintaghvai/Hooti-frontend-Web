import Link from "next/link";
import { SiAparat, SiInstagram, SiTelegram, SiWhatsapp } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              اطلاعات تماس
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="text-gray-700">۰۲۱-۱۲۳۴۵۶۷۸</span>
              </div>

              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-gray-700">info@hotibot.com</span>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-gray-700 text-sm">
                  تهران، خیابان ولیعصر
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              لینک‌های سریع
            </h3>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                صفحه اصلی
              </Link>
              <Link
                href="/about"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                درباره ما
              </Link>
              <Link
                href="/pricing"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                خرید اشتراک
              </Link>
              <Link
                href="/blog"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                وبلاگ
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              شبکه‌های اجتماعی
            </h3>
            <div className="flex gap-3">
              <Link
                target="_blank"
                href="https://www.instagram.com/hootibot.ir"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-indigo-100 transition-colors"
              >
                <SiInstagram className="size-5 text-gray-600" />
              </Link>

              <Link
                target="_blank"
                href="https://t.me/hootibot_ir"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-indigo-100 transition-colors"
              >
                <SiTelegram className="size-5 text-gray-600" />
              </Link>

              <Link
                target="_blank"
                href="https://aparat.com/hootibot"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-indigo-100 transition-colors"
              >
                <SiAparat className="size-5 text-gray-600" />
              </Link>
              <Link
                target="_blank"
                href="https://wa.me/989025697264"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-indigo-100 transition-colors"
              >
                <SiWhatsapp className="size-5 text-gray-600" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              نماد اعتماد
            </h3>
            <a
              referrerPolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=662931&Code=OlOuhuHT7L9jBt21cniBUPjA5u8b5I6o"
            >
              <img
                referrerPolicy="origin"
                src="https://trustseal.enamad.ir/logo.aspx?id=662931&Code=OlOuhuHT7L9jBt21cniBUPjA5u8b5I6o"
                alt=""
                style={{ cursor: "pointer" }}
                code="OlOuhuHT7L9jBt21cniBUPjA5u8b5I6o"
              />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right mb-4 md:mb-0">
              <p className="text-gray-600 text-sm">
                © ۱۴۰۴ هوتی بات. تمام حقوق محفوظ است.
              </p>
            </div>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-gray-600 hover:text-accent text-sm transition-colors"
              >
                حریم خصوصی
              </Link>
              <Link
                href="/terms"
                className="text-gray-600 hover:text-accent text-sm transition-colors"
              >
                شرایط استفاده
              </Link>
              <Link
                href="/sitemap"
                className="text-gray-600 hover:text-accent text-sm transition-colors"
              >
                نقشه سایت
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
