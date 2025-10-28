import Image from "next/image";
import Link from "next/link";

interface LogoPropsType {
  size: "sm" | "md";
}

export default function Logo({ size }: LogoPropsType) {
  return (
    <Link
      href="/"
      className={`font-bold text-accent flex gap-2 items-center ${
        size === "sm" ? "text-xl" : "text-2xl"
      }`}
    >
      <Image
        src="/hootibot.png"
        width={100}
        height={100}
        alt="هوتی بات"
        className="size-10"
      />
      <h1>
        هوتی <span className="text-[#5B574F]">بات</span>
      </h1>
    </Link>
  );
}
