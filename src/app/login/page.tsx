"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineLockClosed,
  HiOutlinePhone,
  HiOutlineMail,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [step, setStep] = useState(1); // 1: Enter information, 2: Enter code
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);

  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });

  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
  ]);

  const handleSubmitCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingCode(true);

    setTimeout(() => {
      setIsSendingCode(false);
      setStep(2);
      console.log("Credentials submitted:", formData);
    }, 1500);
  };

  const handleSubmitVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      console.log("Verification code:", verificationCode.join(""));
      // Redirect user to dashboard
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCodeChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return; // Just numbers is valid

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);

    // Focus to next input
    if (value !== "" && index < 4) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && verificationCode[index] === "" && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const resendCode = () => {
    setIsSendingCode(true);
    setTimeout(() => {
      setIsSendingCode(false);
      setVerificationCode(["", "", "", "", ""]);
      // Focus to first input
      document.getElementById("code-0")?.focus();
    }, 1000);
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
              {step === 1 ? (
                <HiOutlineLockClosed className="size-8 text-white" />
              ) : (
                <HiOutlineMail className="size-8 text-white" />
              )}
            </motion.div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {step === 1 ? "خوش آمدید" : "تایید دو مرحله‌ای"}
            </h1>
            <p className="text-gray-600">
              {step === 1
                ? "لطفا وارد حساب خود شوید"
                : "کد تایید ارسال شده را وارد کنید"}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= 1
                    ? "bg-accent text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                1
              </div>
              <div
                className={`w-12 h-1 mx-2 ${
                  step >= 2 ? "bg-accent" : "bg-gray-300"
                }`}
              ></div>
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= 2
                    ? "bg-accent text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                2
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              // Step 1: Enter information
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmitCredentials}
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
                    شماره تلفن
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
                      placeholder="09xxxxxxxxx"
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

                {/* Submit button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  type="submit"
                  disabled={isSendingCode}
                  className="w-full bg-accent hover:bg-accent/80 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSendingCode ? (
                    <div className="flex items-center justify-center">
                      درحال ارسال کد
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    </div>
                  ) : (
                    "دریافت کد تایید"
                  )}
                </motion.button>
              </motion.form>
            ) : (
              // Step 2: Enter code
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmitVerification}
                className="space-y-6"
              >
                {/* Verification Code */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                    کد ۵ رقمی ارسال شده به {formData.phone} را وارد کنید
                  </label>

                  <div className="flex flex-row-reverse justify-center gap-3">
                    {verificationCode.map((digit, index) => (
                      <input
                        key={index}
                        id={`code-${index}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) =>
                          handleCodeChange(e.target.value, index)
                        }
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200"
                        dir="ltr"
                      />
                    ))}
                  </div>

                  {/* Resend Code */}
                  <div className="text-center mt-4">
                    <button
                      type="button"
                      onClick={resendCode}
                      disabled={isSendingCode}
                      className="cursor-pointer text-accent hover:text-accent/80 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSendingCode ? "درحال ارسال مجدد..." : "ارسال مجدد کد"}
                    </button>
                  </div>
                </motion.div>

                {/* Submit Verification */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  type="submit"
                  disabled={
                    isLoading || verificationCode.some((digit) => digit === "")
                  }
                  className="w-full bg-accent hover:bg-accent/80 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      درحال ورود
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    </div>
                  ) : (
                    "تایید و ورود"
                  )}
                </motion.button>

                {/* Back to credentials */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  type="button"
                  onClick={() => setStep(1)}
                  className="cursor-pointer w-full text-gray-600 hover:text-gray-800 py-2 text-sm transition-colors"
                >
                  بازگشت به مرحله قبل
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Divider - Only show in first step */}
          {step === 1 && (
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
          )}

          {/* Google Login - Only show in first step */}
          {step === 1 && (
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
          )}

          {/* Register Link - Only show in first step */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-6"
            >
              <p className="text-center text-gray-600 text-sm">
                حساب کاربری ندارید؟{" "}
                <Link
                  href="/register"
                  className="text-accent hover:text-accent/80 font-semibold transition-colors"
                >
                  ایجاد حساب
                </Link>
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
