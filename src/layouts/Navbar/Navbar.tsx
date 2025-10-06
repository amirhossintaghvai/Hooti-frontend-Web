"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Profile from "./Profile";
import LoginLinks from "./LoginLinks";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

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
              className="text-gray-700 hover:text-accent transition-colors"
            >
              صفحه اصلی
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-accent transition-colors"
            >
              درباره ما
            </Link>
            <Link
              href="/pricing"
              className="text-gray-700 hover:text-accent transition-colors"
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
