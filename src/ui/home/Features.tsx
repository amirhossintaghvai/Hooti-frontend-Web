import Feature from "./Feature";
import {
  HiOutlineChat,
  HiOutlineClock,
  HiOutlineLightningBolt,
} from "react-icons/hi";
import { FaChartLine, FaSyncAlt, FaUserCog } from "react-icons/fa";

const featuresData = [
  {
    icon: <HiOutlineChat className="size-6 stroke-accent" />,
    title: "پاسخگویی هوشمند",
    content: "پاسخگویی خودکار به سوالات متداول مشتریان در پیام‌رسان‌ها",
  },
  {
    icon: <HiOutlineClock className="size-6 stroke-accent" />,
    title: "۲۴/۷ ساعته",
    content: "خدمات‌رسانی در تمام ساعات شبانه‌روز و هفت روز هفته",
  },
  {
    icon: <HiOutlineLightningBolt className="size-6 stroke-accent" />,
    title: "سریع و دقیق",
    content: "پاسخ‌دهی فوری و دقیق به سوالات مشتریان بدون تاخیر",
  },
  {
    icon: <FaChartLine className="size-6 fill-accent" />,
    title: "داشبورد آماری پیشرفته",
    content: "تحلیل زنده داده‌ها و گزارش‌گیری پیشرفته برای تصمیم‌گیری هوشمند",
  },
  {
    icon: <FaSyncAlt className="size-6 text-accent" />,
    title: "پاسخگویی چند پلتفرمی",
    content: "مدیریت یکپارچه گفت‌وگوها در اینستاگرام ، تلگرام و واتساپ",
  },
  {
    icon: <FaUserCog className="size-6 text-accent" />,
    title: "شخصی‌سازی",
    content: "سفارشی‌سازی کامل تمام بخش‌ها مطابق نیازهای کسب‌وکار شما",
  },
];

export default function Features() {
  return (
    <div className="grid md:grid-cols-3 gap-8 mt-20 text-center">
      {featuresData.map((data, index) => (
        <Feature
          key={index}
          icon={data.icon}
          title={data.title}
          content={data.content}
        />
      ))}
    </div>
  );
}
