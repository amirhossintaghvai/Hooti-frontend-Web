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
        src="/hotibot.svg"
        width={800}
        height={800}
        alt="هوتی بات"
        className="size-10"
      />
      <h1>هوتی بات</h1>
    </Link>
  );
}
