"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineLockClosed,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineRefresh,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [captchaCode, setCaptchaCode] = useState("");
  const [userCaptchaInput, setUserCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

  // Timer for resend code
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Generate captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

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

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
      captcha += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptchaCode(captcha);
    setUserCaptchaInput("");
    setCaptchaError("");

    drawCaptchaOnCanvas(captcha);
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

  const handleSubmitCredentials = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneValidation = validatePhoneNumber(formData.phone);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      return;
    }

    if (!formData.password) {
      setCaptchaError("لطفاً رمز عبور را وارد کنید");
      return;
    }

    if (userCaptchaInput.toUpperCase() !== captchaCode.toUpperCase()) {
      setCaptchaError("کد امنیتی وارد شده صحیح نیست");
      generateCaptcha();
      return;
    }

    setIsSendingCode(true);
    setTimeout(() => {
      setIsSendingCode(false);
      setStep(2);
      setResendTimer(120);
      console.log("Credentials submitted:", {
        ...formData,
        normalizedPhone: normalizePhoneNumber(formData.phone),
      });
    }, 1500);
  };

  const handleSubmitVerification = async (e: React.FormEvent) => {
    e.preventDefault();

    if (verificationCode.some((digit) => digit === "")) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log("Verification code:", verificationCode.join(""));
      alert("ورود موفقیت‌آمیز بود!");
    }, 2000);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      password: e.target.value,
    }));
  };

  const handleCodeChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);

    if (value !== "" && index < 4) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && verificationCode[index] === "" && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const resendCode = () => {
    if (resendTimer > 0) return;

    setIsSendingCode(true);
    setTimeout(() => {
      setIsSendingCode(false);
      setVerificationCode(["", "", "", "", ""]);
      setResendTimer(120);
      const firstInput = document.getElementById("code-0");
      if (firstInput) {
        (firstInput as HTMLInputElement).focus();
      }
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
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
                      value={formatPhoneDisplay(formData.phone)}
                      onChange={handlePhoneChange}
                      className={`w-full px-4 pr-12 py-3 border rounded-lg  ${
                        phoneError ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="۰۹۱۲-XXX-XXXX"
                      dir="ltr"
                      maxLength={13} // 4 + space + 3 + space + 4 = 13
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
                      className="w-full text-left placeholder:text-right py-3 px-10 border border-gray-300 rounded-lg"
                      placeholder="رمز عبور خود را وارد کنید"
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

                {/* Captcha */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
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
                      <p className="text-red-500 text-sm mt-1">
                        {captchaError}
                      </p>
                    )}
                  </div>
                </motion.div>

                {/* Submit button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  type="submit"
                  disabled={isSendingCode || !!phoneError}
                  className="w-full bg-accent hover:bg-accent/80 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSendingCode ? (
                    <div className="flex items-center justify-center">
                      درحال ارسال کد
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    </div>
                  ) : (
                    "ورود"
                  )}
                </motion.button>
              </motion.form>
            ) : (
              // Step 2: Verification code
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
                    کد ۵ رقمی ارسال شده به {formatPhoneDisplay(formData.phone)}{" "}
                    را وارد کنید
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
                        className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-accent transition-all duration-200"
                        dir="ltr"
                      />
                    ))}
                  </div>

                  {/* Resend Code */}
                  <div className="text-center mt-4">
                    <button
                      type="button"
                      onClick={resendCode}
                      disabled={isSendingCode || resendTimer > 0}
                      className="cursor-pointer text-accent hover:text-blue-800 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                    >
                      {isSendingCode
                        ? "درحال ارسال مجدد..."
                        : resendTimer > 0
                        ? `ارسال مجدد پس از ${formatTime(resendTimer)}`
                        : "ارسال مجدد کد"}
                    </button>
                  </div>
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  type="submit"
                  disabled={
                    isLoading || verificationCode.some((digit) => digit === "")
                  }
                  className="w-full bg-accent hover:bg-blue-700 cursor-pointer text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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
                  className="text-accent hover:text-blue-800 font-semibold transition-colors"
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
