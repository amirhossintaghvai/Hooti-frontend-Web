"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineLockClosed,
  HiOutlinePhone,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    repeatPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      console.log("Login attempt:", formData);
      setIsLoading(false);
    }, 2000);
  };

  const handleGoogleLogin = () => {
    // Login by google
    console.log("Google login clicked");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen py-4 overflow-x-hidden bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md mx-4"
      >
        {/* Login card */}
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="size-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <HiOutlineLockClosed className="size-8 text-white" />
            </motion.div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">خوش آمدید</h1>
            <p className="text-gray-600">لطفا حساب کاربری خود را بسازید</p>
          </div>

          {/* Login form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* Phone number field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                نام کاربری
              </label>
              <div className="relative">
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 bg-white"
                  placeholder="شماره تلفن خود را وارد کنید"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <HiOutlinePhone className="size-5 text-gray-400" />
                </div>
              </div>
            </motion.div>

            {/* Password field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                رمز عبور
              </label>
              <div className="relative">
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-[1]">
                  <HiOutlineLockClosed className="size-5 text-gray-400" />
                </div>

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 bg-white"
                  placeholder="رمز عبور خود را وارد کنید"
                />

                {/* Toggle password view */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <HiOutlineEye className="size-5" />
                  ) : (
                    <HiOutlineEyeOff className="size-5" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Repeat password field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                تکرار رمز عبور
              </label>
              <div className="relative">
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-[1]">
                  <HiOutlineLockClosed className="size-5 text-gray-400" />
                </div>

                <input
                  id="repeatPassword"
                  name="repeatPassword"
                  type={showRepeatPassword ? "text" : "password"}
                  required
                  value={formData.repeatPassword}
                  onChange={handleChange}
                  className="w-full pl-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 bg-white"
                  placeholder="رمز عبور خود را تکرار کنید"
                />

                {/* Toggle password view */}
                <button
                  type="button"
                  onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                  className="cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showRepeatPassword ? (
                    <HiOutlineEye className="size-5" />
                  ) : (
                    <HiOutlineEyeOff className="size-5" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Register button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent hover:bg-accent/80 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  درحال ایجاد
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                </div>
              ) : (
                "ایجاد حساب"
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="my-6 flex items-center"
          >
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-sm text-gray-500">یا</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </motion.div>

          {/* Google Login Button */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            onClick={handleGoogleLogin}
            className="w-full bg-white border border-gray-300 hover:border-gray-400 hover:bg-gray-50 cursor-pointer text-gray-700 py-3 px-4 rounded-lg font-medium shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-3"
          >
            <FcGoogle className="size-5" />
            <span>ادامه با گوگل</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-6"
          >
            <p className="text-center text-gray-600 text-sm">
              حساب کاربری دارید؟{" "}
              <Link
                href="/login"
                className="text-accent hover:text-accent/80 font-semibold transition-colors"
              >
                وارد شوید
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
