"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Profile from "./Profile";
import LoginLinks from "./LoginLinks";
import Logo from "@/ui/Logo";

interface DesktopNavPropsType {
  className?: string;
  isLoggedIn: boolean;
}

export default function DesktopNav({
  className,
  isLoggedIn,
}: DesktopNavPropsType) {
  const pathname = usePathname();

  return (
    <nav
      className={`${className} flex justify-between items-center container mx-auto px-4 py-6`}
    >
      <div className="flex gap-8 items-center">
        <Logo size="md" />

        <div className="flex gap-6">
          <Link
            href="/"
            className={`hover:text-accent transition-colors ${
              pathname === "/" ? "text-accent" : "text-gray-700"
            }`}
          >
            صفحه اصلی
          </Link>
          <Link
            href="/about"
            className={`hover:text-accent transition-colors ${
              pathname === "/about" ? "text-accent" : "text-gray-700"
            }`}
          >
            درباره ما
          </Link>
          <Link
            href="/pricing"
            className={`hover:text-accent transition-colors ${
              pathname === "/pricing" ? "text-accent" : "text-gray-700"
            }`}
          >
            خرید اشتراک
          </Link>
          <Link
            href="/blog"
            className={`hover:text-accent transition-colors ${
              pathname === "/blog" ? "text-accent" : "text-gray-700"
            }`}
          >
            وبلاگ
          </Link>
        </div>
      </div>
      <div>{isLoggedIn ? <Profile /> : <LoginLinks />}</div>
    </nav>
  );
}
