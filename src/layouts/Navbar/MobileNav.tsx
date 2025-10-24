"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HiOutlineUser, HiX } from "react-icons/hi";
import { HiBars3 } from "react-icons/hi2";
import Logo from "@/ui/Logo";

interface MobileNavPropsType {
  className?: string;
  isLoggedIn: boolean;
}

export default function MobileNav({
  className,
  isLoggedIn,
}: MobileNavPropsType) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/", label: "صفحه اصلی" },
    { href: "/pricing", label: "خرید اشتراک" },
    { href: "/about", label: "درباره ما" },
    { href: "/blog", label: "وبلاگ" },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`${className} fixed top-0 left-0 right-0 z-40 bg-white shadow-sm border-b border-purple-100`}
      >
        <div className="flex justify-between items-center px-4 py-3">
          {/* Logo */}
          <Logo size="sm" />

          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
            aria-label="باز کردن منو"
          >
            <HiBars3 className="size-6 text-purple-600" />
          </button>
        </div>
      </nav>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 bottom-0 right-0 w-80 max-w-[85vw] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-white">
          <Logo size="sm" />

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors duration-200"
          >
            <HiX className="size-5 text-purple-600" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="p-6">
          <h3 className="text-sm font-semibold text-purple-500 mb-4 uppercase tracking-wide">
            منوی اصلی
          </h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-lg text-purple-700 hover:bg-purple-50 hover:text-purple-800 transition-colors duration-200"
                >
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="font-medium">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Login/Register Section */}
        {!isLoggedIn ? (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg text-center"
              >
                ورود به حساب
              </Link>
              <Link
                href="/register"
                className="w-full py-3 border border-purple-500 text-purple-600 hover:bg-purple-50 rounded-lg font-semibold transition-colors duration-200 text-center"
              >
                ثبت نام
              </Link>
            </div>
          </div>
        ) : (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 w-36 mx-auto h-12 rounded-3xl bg-purple-100"
            >
              <HiOutlineUser className="bg-purple-50 size-12 rounded-full p-2.5 border-4 border-purple-100" />
              سام امیرپور
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
