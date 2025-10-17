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
    question: "آیا می‌توانم چت بات را شخصی‌سازی کنم؟",
    answer:
      "بله، شما می‌توانید پاسخ‌ها، لحن صحبت و جریان مکالمه را کاملاً مطابق با برند و نیازهای کسب و کار خود شخصی‌سازی کنید.",
  },
  {
    question: "چت بات با چه پلتفرم‌هایی یکپارچه می‌شود؟",
    answer:
      "چت بات ما با اینستاگرام، واتس‌اپ، تلگرام سایر پیام رسان ها و وبسایت شما یکپارچه می‌شود. همچنین می‌توانید آن را در اپلیکیشن موبایل خود نیز پیاده‌سازی کنید.",
  },
  {
    question: "هزینه استفاده از سرویس چقدر است؟",
    answer:
      "ما پلن‌های مختلفی با قیمت‌های متنوع داریم که می‌توانید بر اساس حجم مکالمات و نیازهای خود انتخاب کنید.",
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
