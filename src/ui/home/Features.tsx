import Feature from "./Feature";
import {
  HiOutlineChat,
  HiOutlineClock,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const featuresData = [
  {
    icon: <HiOutlineChat className="size-6 stroke-accent" />,
    title: "پاسخگویی هوشمند",
    content: "پاسخگویی خودکار به سوالات متداول مشتریان در پیام‌رسان‌ها",
  },
  {
    icon: <HiOutlineClock className="size-6 stroke-accent" />,
    title: "۲۴ ساعته",
    content: "خدمات‌رسانی در تمام ساعات شبانه‌روز حتی در ایام تعطیل",
  },
  {
    icon: <HiOutlineLightningBolt className="size-6 stroke-accent" />,
    title: "سریع و دقیق",
    content: "پاسخ‌دهی فوری و دقیق به سوالات مشتریان بدون تاخیر",
  },
  {
    icon: <HiOutlineChat className="size-6 stroke-accent" />,
    title: "پاسخگویی هوشمند",
    content: "پاسخگویی خودکار به سوالات متداول مشتریان در پیام‌رسان‌ها",
  },
  {
    icon: <HiOutlineClock className="size-6 stroke-accent" />,
    title: "۲۴ ساعته",
    content: "خدمات‌رسانی در تمام ساعات شبانه‌روز حتی در ایام تعطیل",
  },
  {
    icon: <HiOutlineLightningBolt className="size-6 stroke-accent" />,
    title: "سریع و دقیق",
    content: "پاسخ‌دهی فوری و دقیق به سوالات مشتریان بدون تاخیر",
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
