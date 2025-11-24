"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineLockClosed,
  HiOutlinePhone,
  HiOutlineRefresh,
  HiOutlineUser,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { GoOrganization } from "react-icons/go";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaCode, setCaptchaCode] = useState("");
  const [userCaptchaInput, setUserCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [accountType, setAccountType] = useState<"حقیقی" | "حقوقی">("حقیقی");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    companyName: "",
    companyRegisterNumber: "",
    userRole: "",
    password: "",
    repeatPassword: "",
  });

  const generateCaptcha = useCallback(function () {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
      captcha += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptchaCode(captcha);
    setUserCaptchaInput("");
    setCaptchaError("");

    drawCaptchaOnCanvas(captcha);
  }, []);

  // Generate captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  // Convert Persian/Arabic numbers to English
  const normalizePhoneNumber = (phone: string): string => {
    const persianToEnglish: { [key: string]: string } = {
      "۰": "0",
      "۱": "1",
      "۲": "2",
      "۳": "3",
      "۴": "4",
      "۵": "5",
      "۶": "6",
      "۷": "7",
      "۸": "8",
      "۹": "9",
      "٠": "0",
      "١": "1",
      "٢": "2",
      "٣": "3",
      "٤": "4",
      "٥": "5",
      "٦": "6",
      "٧": "7",
      "٨": "8",
      "٩": "9",
    };

    return phone
      .split("")
      .map((char) => persianToEnglish[char] || char)
      .join("");
  };

  // Phone number validation
  const validatePhoneNumber = (
    phone: string
  ): { isValid: boolean; message: string } => {
    const normalizedPhone = normalizePhoneNumber(phone);
    const cleanPhone = normalizedPhone.replace(/[\s\-\(\)]/g, "");

    if (cleanPhone.length !== 11) {
      return {
        isValid: false,
        message: "شماره موبایل باید ۱۱ رقمی باشد",
      };
    }

    if (!cleanPhone.startsWith("09")) {
      return {
        isValid: false,
        message: "شماره موبایل باید با 09 شروع شود",
      };
    }

    if (!/^\d+$/.test(cleanPhone)) {
      return {
        isValid: false,
        message: "شماره موبایل باید فقط شامل اعداد باشد",
      };
    }

    return { isValid: true, message: "" };
  };

  // Password validation
  const validatePassword = (
    password: string,
    repeatPassword: string
  ): { isValid: boolean; message: string } => {
    if (password.length < 6) {
      return {
        isValid: false,
        message: "رمز عبور باید حداقل ۶ کاراکتر باشد",
      };
    }

    if (password !== repeatPassword) {
      return {
        isValid: false,
        message: "رمز عبور و تکرار آن مطابقت ندارند",
      };
    }

    return { isValid: true, message: "" };
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const normalizedValue = normalizePhoneNumber(value);

    setFormData((prev) => ({
      ...prev,
      phone: normalizedValue,
    }));

    // Real-time validation
    if (value.trim() !== "") {
      const validation = validatePhoneNumber(normalizedValue);
      setPhoneError(validation.message);
    } else {
      setPhoneError("");
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => {
      return { ...prev, name: value };
    });
  };

  const handleCompanyNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => {
      return { ...prev, companyName: value };
    });
  };

  const handleCompanyRegisterNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setFormData((prev) => {
      return { ...prev, companyRegisterNumber: value };
    });
  };

  const handleUserRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => {
      return { ...prev, userRole: value };
    });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Real-time password validation
    if (name === "password" || name === "repeatPassword") {
      const passwordValidation = validatePassword(
        name === "password" ? value : formData.password,
        name === "repeatPassword" ? value : formData.repeatPassword
      );
      setPasswordError(passwordValidation.message);
    }
  };

  const drawCaptchaOnCanvas = (text: string) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#f8fafc");
    gradient.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add noise
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(${Math.random() * 100}, ${Math.random() * 100}, ${
        Math.random() * 100
      }, ${Math.random() * 0.3})`;
      ctx.fillRect(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 2 + 1,
        Math.random() * 2 + 1
      );
    }

    ctx.strokeStyle = "rgba(100, 100, 100, 0.2)";
    ctx.lineWidth = 0.5;

    // Add wave lines
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, Math.random() * height);
      for (let j = 0; j < width; j += 10) {
        ctx.lineTo(j, Math.sin(j * 0.05 + i) * 5 + (height / 3) * (i + 1));
      }
      ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw text with different styles for each character
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const x = (width / (text.length + 1)) * (i + 1);
      const y = height / 2 + (Math.random() - 0.5) * 8;

      ctx.save();
      ctx.translate(x, y);

      const angle = (Math.random() - 0.5) * 0.4;
      ctx.rotate(angle);

      const fontSize = Math.random() * 8 + 22;
      ctx.font = `bold ${fontSize}px Arial`;

      ctx.fillStyle = `rgb(${Math.random() * 100 + 50}, ${
        Math.random() * 100 + 50
      }, ${Math.random() * 100 + 50})`;

      ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
      ctx.shadowBlur = 2;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;

      ctx.fillText(char, 0, 0);
      ctx.restore();
    }

    // Add diagonal lines
    ctx.strokeStyle = "rgba(150, 150, 150, 0.3)";
    ctx.lineWidth = 1;

    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate phone number
    const phoneValidation = validatePhoneNumber(formData.phone);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(
      formData.password,
      formData.repeatPassword
    );
    if (!passwordValidation.isValid) {
      setPasswordError(passwordValidation.message);
      return;
    }

    // Validate captcha
    if (userCaptchaInput.toUpperCase() !== captchaCode.toUpperCase()) {
      setCaptchaError("کد امنیتی وارد شده صحیح نیست");
      generateCaptcha();
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log("Registration submitted:", {
        ...formData,
        normalizedPhone: normalizePhoneNumber(formData.phone),
      });
      alert("حساب کاربری با موفقیت ایجاد شد!");
    }, 2000);
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const formatPhoneDisplay = (phone: string): string => {
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, "");
    if (cleanPhone.length <= 4) return cleanPhone;
    if (cleanPhone.length <= 7)
      return `${cleanPhone.slice(0, 4)} ${cleanPhone.slice(4)}`;
    return `${cleanPhone.slice(0, 4)} ${cleanPhone.slice(
      4,
      7
    )} ${cleanPhone.slice(7)}`;
  };

  return (
    <div className="min-h-screen py-4 overflow-x-hidden bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md md:max-w-2xl mx-4"
      >
        {/* Register card */}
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

          <div className="w-full max-w-md mx-auto flex gap-2 mb-4">
            <button
              onClick={() => setAccountType("حقیقی")}
              className={`${
                accountType === "حقیقی"
                  ? "bg-accent hover:bg-accent/80 text-white"
                  : "border border-accent hover:bg-accent hover:text-white"
              } transition-all py-2 w-full rounded-md cursor-pointer`}
            >
              کاربران حقیقی
            </button>
            <button
              onClick={() => setAccountType("حقوقی")}
              className={`${
                accountType === "حقوقی"
                  ? "bg-accent hover:bg-accent/80 text-white"
                  : "border border-accent hover:bg-accent hover:text-white"
              } not-last-of-type:transition-all shadow-2xl py-2 w-full  rounded-md cursor-pointer`}
            >
              کاربران حقوقی
            </button>
          </div>

          {/* Register form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full name field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  نام و نام خانوادگی
                </label>
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleNameChange}
                    className={
                      "w-full px-4 pr-12 py-3 border rounded-lg border-gray-300"
                    }
                    placeholder="نام خود را وارد کنید"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <HiOutlineUser className="size-5 text-gray-400" />
                  </div>
                </div>
              </motion.div>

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
                    value={formatPhoneDisplay(formData.phone)}
                    onChange={handlePhoneChange}
                    className={`w-full px-4 pr-12 py-3 border rounded-lg ${
                      phoneError ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="۰۹۱۲-XXX-XXXX"
                    maxLength={13}
                    dir="ltr"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <HiOutlinePhone className="size-5 text-gray-400" />
                  </div>
                </div>
                {phoneError && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {phoneError}
                  </p>
                )}
                {!phoneError && formData.phone && (
                  <p className="text-green-600 text-sm mt-1 flex items-center">
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    شماره موبایل معتبر است
                  </p>
                )}
              </motion.div>

              {accountType === "حقوقی" ? (
                <>
                  {/* Company name field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label
                      htmlFor="companyName"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      نام شرکت
                    </label>
                    <div className="relative">
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={handleCompanyNameChange}
                        className={
                          "w-full px-4 pr-12 py-3 border rounded-lg border-gray-300"
                        }
                        placeholder="نام شرکت خود را وارد کنید"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <GoOrganization className="size-5 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Company registration number field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label
                      htmlFor="companyRegisterNumber"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      شماره ثبت شرکت
                    </label>
                    <div className="relative">
                      <input
                        id="companyRegisterNumber"
                        name="companyRegisterNumber"
                        type="text"
                        required
                        value={formData.companyRegisterNumber}
                        onChange={handleCompanyRegisterNumberChange}
                        className={
                          "w-full px-4 pr-12 py-3 border rounded-lg border-gray-300"
                        }
                        placeholder="شماره ثبت  شرکت خود را وارد کنید"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <GoOrganization className="size-5 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>

                  {/* User role field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label
                      htmlFor="userRole"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      سِمت فرد ثبت نام کننده
                    </label>
                    <div className="relative">
                      <input
                        id="userRole"
                        name="userRole"
                        type="text"
                        required
                        value={formData.userRole}
                        onChange={handleUserRoleChange}
                        className={
                          "w-full px-4 pr-12 py-3 border rounded-lg border-gray-300"
                        }
                        placeholder="سِمت خود را وارد کنید"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <HiOutlineUser className="size-5 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>
                </>
              ) : (
                ""
              )}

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
                    onChange={handlePasswordChange}
                    className="w-full placeholder:text-right py-3 px-10 border border-gray-300 rounded-lg"
                    placeholder="رمز عبور خود را وارد کنید"
                    dir="ltr"
                  />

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
                transition={{ delay: 0.5 }}
              >
                <label
                  htmlFor="repeatPassword"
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
                    onChange={handlePasswordChange}
                    className="w-full placeholder:text-right py-3 px-10 border border-gray-300 rounded-lg"
                    placeholder="رمز عبور خود را تکرار کنید"
                    dir="ltr"
                  />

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
                {passwordError && (
                  <p className="text-red-500 text-sm mt-1">{passwordError}</p>
                )}
                {!passwordError &&
                  formData.password &&
                  formData.repeatPassword &&
                  formData.password === formData.repeatPassword && (
                    <p className="text-green-600 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 ml-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      رمز عبور مطابقت دارد
                    </p>
                  )}
              </motion.div>
            </div>

            {/* Captcha */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کد امنیتی
              </label>
              <div className="flex gap-3 items-center">
                <div className="flex-1 flex justify-center">
                  <canvas
                    ref={canvasRef}
                    width={150}
                    height={50}
                    className="border border-gray-300 rounded-lg bg-gray-50 cursor-pointer"
                    onClick={generateCaptcha}
                    title="کلیک برای تغییر کد"
                  />
                </div>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="تغییر کد امنیتی"
                >
                  <HiOutlineRefresh className="size-5" />
                </button>
              </div>
              <div className="mt-2">
                <input
                  type="text"
                  value={userCaptchaInput}
                  onChange={(e) => setUserCaptchaInput(e.target.value)}
                  className="w-full placeholder:text-right px-4 py-3 border border-gray-300 rounded-lg"
                  placeholder="کد نمایش داده شده را وارد کنید"
                  dir="ltr"
                />
                {captchaError && (
                  <p className="text-red-500 text-sm mt-1">{captchaError}</p>
                )}
              </div>
            </motion.div>

            {/* Register button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              type="submit"
              disabled={isLoading || !!phoneError || !!passwordError}
              className="w-full bg-accent hover:bg-accent/80 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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
