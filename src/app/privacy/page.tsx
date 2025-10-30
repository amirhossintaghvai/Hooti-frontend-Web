"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineDocumentText,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineLockClosed,
  HiOutlineShare,
  HiOutlineTrash,
  HiOutlineRefresh,
  HiOutlineMail,
  HiOutlinePaperAirplane,
} from "react-icons/hi";
import { FaCookie } from "react-icons/fa6";
import Navbar from "@/layouts/Navbar/Navbar";
import Footer from "@/layouts/Footer";

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("introduction");
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const sections = [
    { id: "introduction", title: "مقدمه", icon: HiOutlineDocumentText },
    {
      id: "data-collection",
      title: "اطلاعات جمع‌آوری‌شده",
      icon: HiOutlineUser,
    },
    { id: "data-usage", title: "نحوه استفاده از اطلاعات", icon: HiOutlineCog },
    { id: "security", title: "امنیت داده‌ها", icon: HiOutlineLockClosed },
    { id: "sharing", title: "اشتراک‌گذاری اطلاعات", icon: HiOutlineShare },
    { id: "storage", title: "ذخیره و حذف داده‌ها", icon: HiOutlineTrash },
    { id: "cookies", title: "کوکی‌ها", icon: FaCookie },
    { id: "changes", title: "تغییرات سیاست", icon: HiOutlineRefresh },
    { id: "contact", title: "تماس با ما", icon: HiOutlineMail },
  ];

  // Setup Intersection Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const options = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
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

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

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
              سیاست حفظ حریم خصوصی هوتی‌بات
            </h1>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 max-w-2xl mx-auto">
              <p className="text-gray-700 text-lg mb-3">
                آخرین به‌روزرسانی:{" "}
                <span className="font-semibold text-accent">آبان ۱۴۰۴</span>
              </p>
              <p className="text-gray-600">
                هوتی‌بات متعهد است از اطلاعات کاربران و مشتریان خود به بهترین
                شکل محافظت کند.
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
                      هوتی‌بات متعهد است از اطلاعات کاربران و مشتریان خود به
                      بهترین شکل محافظت کند. هدف ما ایجاد محیطی امن و قابل
                      اعتماد برای استفاده از سرویس‌های هوش مصنوعی و چت‌بات‌های
                      ماست.
                    </p>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <p className="text-blue-800 font-semibold text-center">
                        با استفاده از وب‌سایت و خدمات هوتی‌بات، شما با شرایط این
                        سیاست حفظ حریم خصوصی موافقت می‌کنید.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Data Collection */}
                <section
                  id="data-collection"
                  ref={(el) => setSectionRef(el, "data-collection")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <HiOutlineUser className="size-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۲. اطلاعاتی که جمع‌آوری می‌کنیم
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                        اطلاعات ضروری برای ارائه خدمات:
                      </h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-accent rounded-full"></div>
                          </div>
                          <span>
                            نام و اطلاعات تماس (مانند شماره تلفن یا ایمیل)
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-accent rounded-full"></div>
                          </div>
                          <span>اطلاعات حساب کاربری و ورود به سیستم</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-accent rounded-full"></div>
                          </div>
                          <span>
                            داده‌های مربوط به گفتگوهای چت‌بات برای بهبود عملکرد
                            سیستم
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-accent rounded-full"></div>
                          </div>
                          <span>
                            داده‌های فنی شامل IP، مرورگر و دستگاه کاربر
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                      <h3 className="font-semibold text-red-900 mb-3 text-lg">
                        ⚠️ توجه مهم:
                      </h3>
                      <p className="text-red-800">
                        هوتی‌بات هیچ‌گونه اطلاعات حساسی مانند رمز عبور شبکه‌های
                        اجتماعی یا اطلاعات بانکی شما را ذخیره نمی‌کند.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Data Usage */}
                <section
                  id="data-usage"
                  ref={(el) => setSectionRef(el, "data-usage")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <HiOutlineCog className="size-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۳. نحوه استفاده از اطلاعات
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "ارائه و بهبود کیفیت سرویس",
                        description: "ارائه و بهبود کیفیت سرویس چت‌بات",
                      },
                      {
                        title: "شخصی‌سازی پاسخ‌ها",
                        description: "شخصی‌سازی پاسخ‌ها و تجربه کاربری",
                      },
                      {
                        title: "اطلاع‌رسانی",
                        description:
                          "اطلاع‌رسانی در مورد به‌روزرسانی‌ها یا تغییرات سرویس",
                      },
                      {
                        title: "تحلیل داده‌ها",
                        description:
                          "تحلیل داده‌های آماری برای توسعه ویژگی‌های جدید",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                      >
                        <h3 className="font-semibold text-gray-900 mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-700 text-sm">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Security */}
                <section
                  id="security"
                  ref={(el) => setSectionRef(el, "security")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <HiOutlineLockClosed className="size-6 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۴. امنیت داده‌ها
                    </h2>
                  </div>

                  <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                    <p className="text-gray-700 text-lg text-center">
                      تمامی داده‌های کاربران با استفاده از روش‌های رمزگذاری و
                      پروتکل‌های امنیتی محافظت می‌شوند.
                    </p>
                    <p className="text-green-700 text-center mt-3 font-semibold">
                      دسترسی به اطلاعات صرفاً برای اعضای مجاز تیم فنی هوتی‌بات
                      امکان‌پذیر است.
                    </p>
                  </div>
                </section>

                {/* Sharing */}
                <section
                  id="sharing"
                  ref={(el) => setSectionRef(el, "sharing")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <HiOutlineShare className="size-6 text-orange-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۵. اشتراک‌گذاری اطلاعات با اشخاص ثالث
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                      <p className="font-semibold text-red-900">
                        هوتی‌بات اطلاعات کاربران را به هیچ وجه به اشخاص یا
                        شرکت‌های دیگر نمی‌فروشد
                      </p>
                    </div>

                    <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                      <h3 className="font-semibold text-gray-900 mb-4">
                        موارد استثنا:
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-white rounded-full"></div>
                          </div>
                          <span>
                            برای رعایت الزامات قانونی یا دستور مراجع ذی‌صلاح
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="size-2 bg-white rounded-full"></div>
                          </div>
                          <span>
                            برای رفع مشکلات فنی و پشتیبانی، با تیم‌های مجاز و
                            مورد اعتماد
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Storage */}
                <section
                  id="storage"
                  ref={(el) => setSectionRef(el, "storage")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <HiOutlineTrash className="size-6 text-gray-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۶. ذخیره و حذف داده‌ها
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <p>
                        داده‌های شما تا زمانی که از سرویس هوتی‌بات استفاده
                        می‌کنید در سیستم ذخیره می‌شوند.
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <p className="font-semibold text-green-800">
                        در صورت درخواست کاربر یا حذف حساب، اطلاعات مرتبط طی ۳۰
                        روز کاری از سرورهای ما حذف خواهند شد.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Cookies */}
                <section
                  id="cookies"
                  ref={(el) => setSectionRef(el, "cookies")}
                  className="mb-12 scroll-mt-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                      <FaCookie className="size-6 text-indigo-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۷. کوکی‌ها (Cookies)
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <p>
                      هوتی‌بات ممکن است از کوکی‌ها برای بهبود تجربه کاربری
                      استفاده کند.
                    </p>

                    <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                      <p className="font-semibold text-orange-800">
                        شما می‌توانید از طریق تنظیمات مرورگر خود ذخیره کوکی‌ها
                        را غیرفعال کنید، اما ممکن است برخی بخش‌های سایت به‌درستی
                        کار نکنند.
                      </p>
                    </div>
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
                      <HiOutlineRefresh className="size-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      ۸. تغییرات در سیاست حفظ حریم خصوصی
                    </h2>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <p>
                      ممکن است این سیاست به‌روزرسانی شود. هرگونه تغییر از طریق
                      وب‌سایت اعلام خواهد شد.
                    </p>

                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <p className="font-semibold text-green-800">
                        ادامه استفاده از سرویس‌ها پس از تغییرات، به معنای پذیرش
                        نسخه جدید سیاست است.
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
                      ۹. تماس با ما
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
