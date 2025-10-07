"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Profile from "./Profile";
import LoginLinks from "./LoginLinks";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 bg-white">
      <nav className="flex justify-between items-center container mx-auto px-4 py-6">
        <div className="flex gap-8 items-center">
          <Link
            href="/"
            className="text-2xl font-bold text-accent flex gap-2 "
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
          </div>
        </div>
        <div>{isLoggedIn ? <Profile /> : <LoginLinks />}</div>
      </nav>
    </header>
  );
}
