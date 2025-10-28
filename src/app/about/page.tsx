"use client";

import Footer from "@/layouts/Footer";
import Navbar from "@/layouts/Navbar/Navbar";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  HiCheck,
  HiOutlineLightningBolt,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineX,
} from "react-icons/hi";
import { RiTelegram2Line } from "react-icons/ri";

export default function AboutPage() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const normalizePhoneNumber = (phone: string): string => {
    const persianToEnglish: { [key: string]: string } = {
      "۰": "0",
      "۱": "1",
      "۲": "2",
      "۳": "3",
      "۴": "4",
      "۵": "5",
      "۶": "6",
      "۷": "7",
      "۸": "8",
      "۹": "9",
      "٠": "0",
      "١": "1",
      "٢": "2",
      "٣": "3",
      "٤": "4",
      "٥": "5",
      "٦": "6",
      "٧": "7",
      "٨": "8",
      "٩": "9",
    };

    return phone
      .split("")
      .map((char) => persianToEnglish[char] || char)
      .join("");
  };

  // Phone numbr validation
  const validatePhoneNumber = (
    phone: string
  ): { isValid: boolean; message: string } => {
    const normalizedPhone = normalizePhoneNumber(phone);
    const cleanPhone = normalizedPhone.replace(/[\s\-\(\)]/g, "");

    if (cleanPhone.length !== 11) {
      return {
        isValid: false,
        message: "شماره موبایل باید ۱۱ رقمی باشد",
      };
    }

    if (!cleanPhone.startsWith("09")) {
      return {
        isValid: false,
        message: "شماره موبایل باید با 09 شروع شود",
      };
    }

    if (!/^\d+$/.test(cleanPhone)) {
      return {
        isValid: false,
        message: "شماره موبایل باید فقط شامل اعداد باشد",
      };
    }

    return { isValid: true, message: "" };
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const normalizedValue = normalizePhoneNumber(value);

    setFormData((prev) => ({
      ...prev,
      phone: normalizedValue,
    }));

    // Validation
    if (value.trim() !== "") {
      const validation = validatePhoneNumber(normalizedValue);
      setPhoneError(validation.message);
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // اعتبارسنجی نهایی شماره موبایل
    const phoneValidation = validatePhoneNumber(formData.phone);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      return;
    }

    setIsSubmitting(true);

    // شبیه‌سازی ارسال فرم
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsSubmitting(false);
      setIsConsultationModalOpen(false);
      setFormData({ firstName: "", lastName: "", phone: "" });
      setPhoneError("");
      alert("درخواست مشاوره شما با موفقیت ثبت شد!");
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name !== "phone") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Close modal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsConsultationModalOpen(false);
        setPhoneError("");
      }
    };

    if (isConsultationModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isConsultationModalOpen]);

  const formatPhoneDisplay = (phone: string): string => {
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, "");
    if (cleanPhone.length <= 4) return cleanPhone;
    if (cleanPhone.length <= 7)
      return `${cleanPhone.slice(0, 4)} ${cleanPhone.slice(4)}`;
    return `${cleanPhone.slice(0, 4)} ${cleanPhone.slice(
      4,
      7
    )} ${cleanPhone.slice(7)}`;
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-purple-600 via-accent to-blue-600">
          <div className="absolute inset-0 bg-black/10"></div>

          <div className="relative container mx-auto px-4 py-24">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                درباره هوتی‌بات
              </h1>

              <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                ما باور داریم که هر کسب‌وکاری شایسته بهترین ابزارهای ارتباط با
                مشتری است
              </p>
            </div>
          </div>

          {/* Wave Divider */}
          <div className="absolute bottom-0 left-0 right-0 transform rotate-180">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="w-full h-12 text-gray-50 fill-current"
            >
              <path
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                opacity=".25"
              ></path>
              <path
                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                opacity=".5"
              ></path>
              <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
            </svg>
          </div>
        </div>

        {/* Rest of the content remains the same */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* About text */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  داستان ما
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  ایده‌ی هوتی‌بات از یک دغدغه‌ی ساده شروع شد:
                  <strong>
                    چطور می‌توانیم به کسب‌وکارهای ایرانی کمک کنیم تا ارتباطی
                    سریع‌تر، هوشمندتر و مؤثرتر با مشتریانشان داشته باشند؟
                  </strong>
                  <br />
                  تیم هوتی‌بات با همین هدف شکل گرفت. از روزهای اول با شور و
                  انرژی فراوان کار روی اولین نسخه آغاز شد، و از آن زمان تا
                  امروز، هوتی‌بات هر روز در حال{" "}
                  <strong>رشد، توسعه و بهبود</strong> است. ما باور داریم آینده‌ی
                  ارتباط با مشتری، در دستان هوش مصنوعی است و هوتی‌بات آمده تا
                  این آینده را برای کسب‌وکارهای ایرانی رقم بزند.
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
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>اتصال آسان به پلتفرم ها</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HiCheck className="size-3 text-accent" />
                    </div>
                    <span>امنیت بالا در نگه داری از داده ها</span>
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
                    ۱۰۰+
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
                    ۳۰k+
                  </div>
                  <div className="text-gray-600 text-sm">مکالمه روزانه</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div
          id="contact"
          className="bg-white border-t border-gray-200"
        >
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
                <Link
                  target="_blank"
                  href="tel:02191035304"
                  className="bg-accent py-2 px-4 rounded-lg text-white"
                >
                  ۰۲۱-۹۱۰۳۵۳۰۴
                </Link>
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
                <Link
                  target="_blank"
                  href="mailto:info@hootibot.ir"
                  className="bg-accent py-2 px-4 rounded-lg text-white"
                >
                  info@hootibot.ir
                </Link>
              </div>

              {/* Telegram */}
              <div className="text-center bg-gray-50 rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <RiTelegram2Line className="size-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  پشتیبانی آنلاین
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  چت آنلاین در تلگرام
                </p>
                <Link
                  target="_blank"
                  href="https://t.me/Hootichat_bot"
                  className="bg-accent py-2 px-4 rounded-lg text-white"
                >
                  Hootichat_bot@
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
                  مشاهده اشتراک ها
                </Link>
                <button
                  onClick={() => setIsConsultationModalOpen(true)}
                  className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  درخواست مشاوره
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {/* Consultation Modal */}
      {isConsultationModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            ref={modalRef}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-auto animate-in fade-in-zoom-in-95 duration-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                درخواست مشاوره
              </h3>
              <button
                onClick={() => {
                  setIsConsultationModalOpen(false);
                  setPhoneError("");
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <HiOutlineX className="size-6" />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  نام
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                  placeholder="نام خود را وارد کنید"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  نام خانوادگی
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                  placeholder="نام خانوادگی خود را وارد کنید"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  شماره تماس
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formatPhoneDisplay(formData.phone)}
                  onChange={handlePhoneChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 ${
                    phoneError ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="۰۹۱۲ XXX XXXX"
                  dir="ltr"
                  maxLength={13}
                />
                {phoneError && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <HiOutlineX className="size-3" />
                    {phoneError}
                  </p>
                )}
                {!phoneError && formData.phone && (
                  <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                    <HiCheck className="size-3" />
                    شماره موبایل معتبر است
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !!phoneError}
                className="w-full bg-accent text-white py-3 px-4 rounded-lg font-semibold hover:bg-accent/80 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    در حال ثبت...
                  </>
                ) : (
                  "ثبت درخواست مشاوره"
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <p className="text-xs text-gray-600 text-center">
                کارشناسان ما در کمتر از ۲۴ ساعت با شما تماس خواهند گرفت
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
