import Footer from "@/layouts/Footer";
import Navbar from "@/layouts/Navbar/Navbar";
import Link from "next/link";
import {
  HiCheck,
  HiOutlineChat,
  HiOutlineLightningBolt,
  HiOutlineMail,
  HiOutlinePhone,
} from "react-icons/hi";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Introduction (header) */}
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-24">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                درباره هوتی بات
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                ما باور داریم که هر کسب و کاری شایسته بهترین ابزارهای ارتباط با
                مشتری است
              </p>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* About text */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  داستان ما
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  هوتی بات در سال ۱۴۰۴ با یک ماموریت ساده تأسیس شد:
                  <strong>
                    {" "}
                    تبدیل کردن ارتباط با مشتری به یک تجربه لذت‌بخش و کارآمد
                  </strong>
                  . ما متوجه شدیم که بسیاری از کسب و کارهای آنلاین ایرانی با
                  چالش پاسخگویی به موقع به مشتریان روبرو هستند.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  ماموریت ما
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  ماموریت ما این است که با استفاده از تکنولوژی‌های روز دنیا،
                  فرآیند ارتباط بین کسب و کارها و مشتریانشان را ساده‌تر، سریع‌تر
                  و مؤثرتر کنیم. ما به کیفیت خدمات و رضایت مشتریان خود اهمیت
                  بسیاری می‌دهیم.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  چرا ما را انتخاب کنید؟
                </h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>پاسخگویی ۲۴ ساعته حتی در ایام تعطیل</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>پشتیبانی فارسی و اختصاصی</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>قیمت‌گذاری شفاف و مناسب</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>راه‌اندازی سریع و آسان</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineLightningBolt className="size-12 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  در یک نگاه
                </h3>
                <p className="text-gray-600">آمارهای کلیدی ما</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    ۵۰۰+
                  </div>
                  <div className="text-gray-600 text-sm">کسب و کار فعال</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">۹۸%</div>
                  <div className="text-gray-600 text-sm">رضایت مشتریان</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    ۲۴/۷
                  </div>
                  <div className="text-gray-600 text-sm">پشتیبانی</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    ۵۰k+
                  </div>
                  <div className="text-gray-600 text-sm">مکالمه روزانه</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                راه‌های ارتباط با ما
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                ما همیشه آماده پاسخگویی به سوالات و پیشنهادات شما هستیم
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Phone call */}
              <div className="text-center bg-gray-50 rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlinePhone className="size-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  تماس تلفنی
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  پاسخگویی همه روزه از ساعت ۹ صبح تا ۶ عصر
                </p>
                <div className="text-accent font-semibold">۰۲۱-۱۲۳۴۵۶۷۸</div>
              </div>

              {/* Email */}
              <div className="text-center bg-gray-50 rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineMail className="size-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  ایمیل
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  پاسخگویی در کمتر از ۲۴ ساعت
                </p>
                <div className="text-accent font-semibold">
                  info@hotibot.com
                </div>
              </div>

              {/* Onlice support */}
              <div className="text-center bg-gray-50 rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineChat className="size-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  پشتیبانی آنلاین
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  چت آنلاین با تیم پشتیبانی
                </p>
                <Link
                  href="/contact"
                  className="inline-block bg-accent text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  شروع گفتگو
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-accent">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-4">
                آماده شروع هستید؟
              </h2>
              <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
                همین امروز هوتی بات را به کسب و کار خود اضافه کنید و شاهد تحول
                در ارتباط با مشتریان باشید
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/pricing"
                  className="bg-white text-accent px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  مشاهده تعرفه‌ها
                </Link>
                <Link
                  href="/contact"
                  className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  درخواست مشاوره
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
