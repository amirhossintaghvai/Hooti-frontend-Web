import Link from "next/link";
import { useState } from "react";
import { HiOutlineCog, HiOutlineLogout, HiOutlineUser } from "react-icons/hi";

export default function Profile() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        className={`relative outline-none z-50 flex justify-center items-center cursor-pointer size-12 border  rounded-full ${
          isOpen ? "border-white" : "border-gray-700"
        }`}
        onClick={() => setIsOpen((isOpen) => !isOpen)}
      >
        <HiOutlineUser
          className={`size-8 ${isOpen ? "stroke-white" : "stroke-gray-700"}`}
        />
      </button>
      {/* Screen overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`z-40 fixed inset-0  bg-gray-900/50 transition-all backdrop-blur-xs ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      ></div>
      <div
        className={`z-50 absolute top-20 left-0 p-6 bg-white w-max shadow-lg rounded-xl min-w-64 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <span className="text-xl font-semibold border-b border-gray-700 w-full inline-block pb-2 mb-2 text-gray-900">
          سام امیرپور
        </span>
        <ul className="flex flex-col border-b border-gray-700 py-4 text-gray-700">
          <li>
            <Link
              href="/dashboard"
              className="flex gap-2 py-2 px-4 rounded-lg transition-all hover:bg-accent hover:text-white group"
            >
              <HiOutlineUser className="size-6 stroke-gray-700 group-hover:stroke-white" />
              <span>حساب کاربری</span>
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/settings"
              className="flex gap-2 py-2 px-4 rounded-lg transition-all hover:bg-accent hover:text-white group"
            >
              <HiOutlineCog className="size-6 stroke-gray-700 group-hover:stroke-white" />
              <span>تنظیمات</span>
            </Link>
          </li>
        </ul>
        <Link
          href="/logout"
          className="flex gap-2 mt-4 py-2 px-4 rounded-lg transition-all text-gray-700 hover:bg-red-500 hover:text-white group"
        >
          <HiOutlineLogout className="size-6 stroke-gray-700 group-hover:stroke-white" />
          <span>خروج از حساب</span>
        </Link>
      </div>
    </div>
  );
}
