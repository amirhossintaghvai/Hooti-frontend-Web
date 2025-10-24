"use client";
import { useState } from "react";
import { HiOutlineChevronDown } from "react-icons/hi";

const faqItems = [
  {
    question: "چت بات چگونه به کسب و کار من کمک می‌کند؟",
    answer:
      "چت بات هوشمند ما به صورت ۲۴ ساعته به سوالات مشتریان شما پاسخ می‌دهد، اطلاعات محصولات را ارائه می‌کند و فرآیند خرید را تسهیل می‌کند. این باعث افزایش رضایت مشتری و کاهش حجم کار شما می‌شود.",
  },
  {
    question: "هوتی‌بات دقیقاً چیست؟",
    answer:
      "هوتی‌بات یک چت‌بات هوش مصنوعی برای کسب‌وکارهاست که به‌صورت خودکار به سوالات مشتریان پاسخ می‌دهد، آن‌ها را راهنمایی می‌کند و تجربه‌ی خرید یا پشتیبانی را ساده‌تر می‌سازد.",
  },
  {
    question: "هوتی‌بات به چه پلتفرم‌هایی متصل می‌شود؟",
    answer:
      "در حال حاضر هوتی‌بات به تلگرام و وب‌سایت شما متصل می‌شود و به‌زودی امکان اتصال به واتساپ و دایرکت اینستاگرام نیز فراهم خواهد شد.",
  },
  {
    question: "آیا می‌توانم هوتی‌بات را به دیتابیس خودم متصل کنم؟",
    answer:
      "بله، هوتی‌بات قابلیت اتصال مستقیم به دیتابیس شما را دارد تا بتواند اطلاعات دقیق محصولات، سفارش‌ها یا خدمات شما را در گفتگوها استفاده کند.",
  },
  {
    question: "آیا امکان تنظیم پرامپت یا رفتار چت‌بات وجود دارد؟",
    answer:
      "بله، شما می‌توانید با تنظیم پرامپت اختصاصی، شخصیت و نحوه پاسخ‌گویی چت‌بات را مطابق با لحن برند خود تنظیم کنید.",
  },
  {
    question: "آیا هوتی‌بات گزارش و آمار هم ارائه می‌دهد؟",
    answer:
      "بله، هوتی‌بات داشبوردی از آمار گفتگوها، تعداد کاربران، رضایت مشتریان و عملکرد کلی چت‌بات در اختیار شما قرار می‌دهد.",
  },
  {
    question: "برای استفاده از هوتی‌بات نیاز به دانش فنی دارم؟",
    answer:
      "خیر، راه‌اندازی هوتی‌بات بسیار ساده است. تنها کافی است ثبت‌نام کنید و چند مرحله کوتاه برای اتصال پلتفرم‌ها را طی کنید.",
  },
  {
    question: "آیا می‌توانم چند ادمین برای مدیریت چت‌بات تعیین کنم؟",
    answer:
      "بله، در پنل مدیریتی هوتی‌بات می‌توانید چند ادمین با سطح دسترسی متفاوت تعریف کنید.",
  },
  {
    question: "آیا اطلاعات کاربران من محفوظ می‌ماند؟",
    answer:
      "کاملاً. امنیت داده‌ها برای ما در اولویت است و تمامی اطلاعات شما و مشتریانتان به‌صورت رمزگذاری‌شده ذخیره می‌شود.",
  },
  {
    question: "آیا می‌توانم نسخه رایگان یا دمو از هوتی‌بات تست کنم؟",
    answer:
      "خیر — امکان استفاده‌ی رایگان کامل وجود ندارد، اما می‌توانید یک نسخه آزمایشی از چت‌بات را مستقیماً روی وب‌سایت هوتی‌بات و بات تلگرام هوتی‌بات مشاهده و قابلیت‌های آن را بررسی کنید.",
  },
  {
    question: "چطور می‌توانم با پشتیبانی هوتی‌بات ارتباط بگیرم؟",
    answer:
      "از طریق چت تلگرام و واتساپ، ارسال تیکت در سایت، یا ایمیل رسمی هوتی‌بات می‌توانید به‌صورت مستقیم با تیم ما در ارتباط باشید.",
  },
];
export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="mt-28 pt-16 pb-8 bg-white rounded-xl shadow-lg">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          سوالات متداول
        </h2>
        <div className="max-w-3xl mx-auto">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-b-0"
            >
              <button
                className="w-full py-6 text-right flex justify-between items-center focus:outline-none cursor-pointer"
                onClick={() => toggleAccordion(index)}
              >
                <span className="text-base md:text-lg font-semibold text-gray-800">
                  {item.question}
                </span>
                <HiOutlineChevronDown
                  className={`w-5 h-5 text-accent transition-transform duration-300 ${
                    activeIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="text-sm md:text-base pb-6 text-gray-600 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
