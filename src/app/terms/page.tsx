"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineShieldCheck,
  HiOutlineDocumentText,
  HiOutlineUser,
  HiOutlineCreditCard,
  HiOutlineCog,
  HiOutlineExclamation,
  HiOutlineLockClosed,
  HiOutlineRefresh,
  HiOutlineMail,
  HiOutlinePaperAirplane,
} from "react-icons/hi";
import Navbar from "@/layouts/Navbar/Navbar";
import Footer from "@/layouts/Footer";

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState("introduction");
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const sections = useMemo(function () {
    return [
      { id: "introduction", title: "مقدمه", icon: HiOutlineDocumentText },
      { id: "definitions", title: "تعاریف", icon: HiOutlineDocumentText },
      { id: "usage", title: "استفاده مجاز", icon: HiOutlineShieldCheck },
      { id: "account", title: "حساب کاربری", icon: HiOutlineUser },
      { id: "payment", title: "پرداخت و اشتراک", icon: HiOutlineCreditCard },
      { id: "access", title: "دسترسی و تغییرات", icon: HiOutlineCog },
      {
        id: "responsibility",
        title: "مسئولیت‌ها",
        icon: HiOutlineExclamation,
      },
      {
        id: "intellectual",
        title: "مالکیت معنوی",
        icon: HiOutlineLockClosed,
      },
      { id: "suspension", title: "لغو حساب", icon: HiOutlineRefresh },
      { id: "changes", title: "تغییرات شرایط", icon: HiOutlineDocumentText },
      { id: "contact", title: "تماس با ما", icon: HiOutlineMail },
    ];
  }, []);

  // Setup Intersection Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const options = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Adjust these values to change when section becomes active
      threshold: 0,
    };

    sections.forEach((section) => {
      const element = sectionRefs.current[section.id];
      if (element) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(section.id);
            }
          });
        }, options);

        observer.observe(element);
        observers.push(observer);
      }
    });

    // Cleanup function
    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sections]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = sectionRefs.current[sectionId];
    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const setSectionRef = (element: HTMLElement | null, sectionId: string) => {
    sectionRefs.current[sectionId] = element;
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4 mt-12">
              شرایط استفاده از خدمات هوتی‌بات
            </h1>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 max-w-2xl mx-auto">
              <p className="text-gray-700 text-lg mb-3">
                آخرین به‌روزرسانی:{" "}
                <span className="font-semibold text-accent">آبان ۱۴۰۴</span>
              </p>
              <p className="text-gray-600">
                لطفاً قبل از استفاده از خدمات، این شرایط را با دقت مطالعه کنید.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:w-80 flex-shrink-0"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-8">
                <h3 className="font-semibold text-gray-900 mb-4 text-lg flex items-center gap-2">
                  <HiOutlineDocumentText className="size-5 text-accent" />
                  فهرست مطالب
                </h3>

                <nav className="space-y-2">
                  {sections.map((section, index) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`cursor-pointer w-full text-right p-3 rounded-xl transition-all duration-200 flex items-center gap-3 group ${
                          isActive
                            ? "bg-accent text-white shadow-md transform scale-105"
                            : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:scale-105"
                        }`}
                      >
                        <Icon
                          className={`size-4 flex-shrink-0 transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-gray-400 group-hover:text-accent"
                          }`}
                        />
                        <span className="flex-1 text-sm font-medium">
                          {section.title}
                        </span>
                        <span
                          className={`text-xs transition-colors ${
                            isActive ? "text-white/70" : "text-gray-400"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Active indicator dot */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="size-2 bg-white rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex-1"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
                {/* Introduction */}
                <section
                  id="introduction"
                  ref={(el) => setSectionRef(el, "introduction")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <HiOutlineDocumentText className="size-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۱. مقدمه
                    </h2>
                  </div>

                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p>
                      این شرایط استفاده، نحوه‌ی دسترسی و استفاده از سرویس‌های
                      هوتی‌بات را مشخص می‌کند. با ثبت‌نام یا استفاده از خدمات
                      هوتی‌بات، شما به عنوان کاربر، موافقت خود را با مفاد این
                      شرایط اعلام می‌کنید.
                    </p>
                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                      <p className="text-orange-800 flex items-start gap-2">
                        <HiOutlineExclamation className="size-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span>
                          لطفاً قبل از استفاده از خدمات، این شرایط را با دقت
                          مطالعه کنید.
                        </span>
                      </p>
                    </div>
                  </div>
                </section>

                {/* Definitions */}
                <section
                  id="definitions"
                  ref={(el) => setSectionRef(el, "definitions")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <HiOutlineDocumentText className="size-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۲. تعاریف
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                        کاربر
                      </h3>
                      <p className="text-gray-700">
                        شخص حقیقی یا حقوقی که از خدمات هوتی‌بات استفاده می‌کند.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                        سرویس
                      </h3>
                      <p className="text-gray-700">
                        کلیه امکانات ارائه‌شده توسط هوتی‌بات از جمله چت‌بات هوش
                        مصنوعی، پنل مدیریت و ابزارهای ارتباطی.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                        داده‌ها
                      </h3>
                      <p className="text-gray-700">
                        هر نوع اطلاعات، پیام یا فایل ارسال‌شده توسط کاربر یا
                        مشتریان او.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Usage */}
                <section
                  id="usage"
                  ref={(el) => setSectionRef(el, "usage")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <HiOutlineShieldCheck className="size-6 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۳. استفاده مجاز از خدمات
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <HiOutlineShieldCheck className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p>
                        کاربران موظف‌اند از خدمات هوتی‌بات فقط در چارچوب قوانین
                        جمهوری اسلامی ایران استفاده کنند.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border border-red-200">
                      <HiOutlineExclamation className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <p>
                        استفاده از هوتی‌بات برای فعالیت‌های غیرقانونی، تبلیغات
                        گمراه‌کننده، ارسال هرزنامه (Spam)، یا انتشار محتوای
                        نامناسب ممنوع است.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                      <HiOutlineUser className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <p>
                        کاربر مسئول محتوایی است که از طریق چت‌بات خود منتشر
                        می‌کند.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Account */}
                <section
                  id="account"
                  ref={(el) => setSectionRef(el, "account")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <HiOutlineUser className="size-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۴. حساب کاربری
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <p>
                      برای استفاده از هوتی‌بات لازم است حساب کاربری ایجاد کنید.
                    </p>

                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <p className="font-semibold text-gray-900 mb-2">
                        امنیت حساب:
                      </p>
                      <p>
                        حفظ امنیت حساب (رمز عبور و دسترسی) برعهده‌ی کاربر است.
                      </p>
                    </div>

                    <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                      <p className="font-semibold text-gray-900 mb-2">توجه:</p>
                      <p>
                        در صورت مشاهده‌ی فعالیت مشکوک، هوتی‌بات حق دارد دسترسی
                        کاربر را به‌صورت موقت یا دائم محدود کند.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Payment */}
                <section
                  id="payment"
                  ref={(el) => setSectionRef(el, "payment")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <HiOutlineCreditCard className="size-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۵. پرداخت و اشتراک‌ها
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                      <HiOutlineCreditCard className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p>
                        استفاده از خدمات هوتی‌بات نیازمند خرید اشتراک فعال است.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl">
                      <HiOutlineShieldCheck className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <p>
                        مبالغ پرداختی به‌صورت آنلاین و از طریق درگاه‌های معتبر
                        انجام می‌شود.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-xl">
                      <HiOutlineExclamation className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <p>
                        در صورت لغو اشتراک، مبالغ پرداختی قابل استرداد نیست، مگر
                        در شرایط خاص که توسط پشتیبانی تایید شود.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Access */}
                <section
                  id="access"
                  ref={(el) => setSectionRef(el, "access")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <HiOutlineCog className="size-6 text-gray-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۶. دسترسی و تغییرات در سرویس
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <p>
                      هوتی‌بات ممکن است در هر زمان جهت بهبود عملکرد، بروزرسانی
                      یا نگهداری، دسترسی به برخی سرویس‌ها را موقتاً محدود کند.
                    </p>

                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <p className="font-semibold">توجه مهم:</p>
                      <p>
                        تغییرات یا توقف موقت خدمات، حقی برای مطالبه خسارت برای
                        کاربران ایجاد نمی‌کند.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Responsibility */}
                <section
                  id="responsibility"
                  ref={(el) => setSectionRef(el, "responsibility")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <HiOutlineExclamation className="size-6 text-orange-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۷. مسئولیت‌ها
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                      <p>
                        هوتی‌بات مسئولیتی در قبال خطاهای ناشی از استفاده نادرست،
                        قطعی اینترنت یا مشکلات فنی خارج از کنترل خود ندارد.
                      </p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <p>
                        مسئولیت صحت داده‌های واردشده و تنظیمات چت‌بات بر عهده
                        کاربر است.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Intellectual Property */}
                <section
                  id="intellectual"
                  ref={(el) => setSectionRef(el, "intellectual")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <HiOutlineLockClosed className="size-6 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۸. حقوق مالکیت معنوی
                    </h2>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                    <p className="text-gray-700 text-lg font-semibold text-center">
                      تمامی حقوق مادی و معنوی وب‌سایت، برند، محتوا، طراحی، و
                      کدهای هوتی‌بات متعلق به تیم توسعه‌دهنده‌ی آن است.
                    </p>
                    <p className="text-red-600 text-center mt-3 font-semibold">
                      هرگونه کپی‌برداری یا استفاده بدون مجوز کتبی ممنوع است.
                    </p>
                  </div>
                </section>

                {/* Account Suspension */}
                <section
                  id="suspension"
                  ref={(el) => setSectionRef(el, "suspension")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <HiOutlineRefresh className="size-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۹. لغو یا تعلیق حساب کاربر
                    </h2>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                    <p className="text-gray-700 text-lg text-center">
                      هوتی‌بات حق دارد در صورت تخلف از شرایط استفاده یا استفاده
                      نادرست از سرویس، حساب کاربر را تعلیق یا حذف نماید.
                    </p>
                  </div>
                </section>

                {/* Changes */}
                <section
                  id="changes"
                  ref={(el) => setSectionRef(el, "changes")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <HiOutlineDocumentText className="size-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۱۰. تغییرات در شرایط استفاده
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <p>
                      هوتی‌بات ممکن است در هر زمان این شرایط را به‌روزرسانی کند.
                      نسخه جدید از طریق وب‌سایت اطلاع‌رسانی خواهد شد.
                    </p>

                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <p className="font-semibold text-green-800">
                        ادامه‌ی استفاده از سرویس به‌منزله‌ی پذیرش شرایط جدید
                        است.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Contact */}
                <section
                  id="contact"
                  ref={(el) => setSectionRef(el, "contact")}
                  className="scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                      <HiOutlineMail className="size-6 text-indigo-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۱۱. تماس با ما
                    </h2>
                  </div>

                  <div className="bg-gradient-to-br from-accent to-purple-600 rounded-2xl p-8 text-white">
                    <div className="flex items-center gap-3 mb-6">
                      <HiOutlinePaperAirplane className="size-8" />
                      <h3 className="text-xl font-semibold">راه‌های ارتباطی</h3>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                        <HiOutlineMail className="size-5" />
                        <div>
                          <p className="font-semibold">ایمیل پشتیبانی</p>
                          <p className="text-white/90">support@hootibot.ir</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                        <HiOutlinePaperAirplane className="size-5" />
                        <div>
                          <p className="font-semibold">تلگرام پشتیبانی</p>
                          <p className="text-white/90">@HootibotSupport</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-white/20">
                      <p className="text-white/80 text-sm text-center">
                        آخرین به‌روزرسانی: آبان ۱۴۰۴
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
