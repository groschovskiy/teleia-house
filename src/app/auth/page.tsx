"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-body bg-[#f6f8f8] dark:bg-[#102022] text-[#111718] dark:text-white transition-colors duration-200">
      {/* Minimal Header */}
      <header className="flex items-center justify-between px-6 py-4 md:px-10 md:py-5 border-b border-[#f0f4f4] dark:border-[#1e2a2c] bg-white dark:bg-[#151f20]">
        <Link
          className="flex items-center gap-3 text-[#111718] dark:text-white hover:opacity-80 transition-opacity"
          href="/"
        >
          <div className="size-8 text-[#13daec]">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.263 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z"
                fill="currentColor"
              ></path>
              <path
                clipRule="evenodd"
                d="M10.4485 13.8519C10.4749 13.9271 10.6203 14.246 11.379 14.7361C12.298 15.3298 13.7492 15.9145 15.6717 16.3735C18.0007 16.9296 20.8712 17.2655 24 17.2655C27.1288 17.2655 29.9993 16.9296 32.3283 16.3735C34.2508 15.9145 35.702 15.3298 36.621 14.7361C37.3796 14.246 37.5251 13.9271 37.5515 13.8519C37.5287 13.7876 37.4333 13.5973 37.0635 13.2931C36.5266 12.8516 35.6288 12.3647 34.343 11.9175C31.79 11.0295 28.1333 10.4437 24 10.4437C19.8667 10.4437 16.2099 11.0295 13.657 11.9175C12.3712 12.3647 11.4734 12.8516 10.9365 13.2931C10.5667 13.5973 10.4713 13.7876 10.4485 13.8519ZM37.5563 18.7877C36.3176 19.3925 34.8502 19.8839 33.2571 20.2642C30.5836 20.9025 27.3973 21.2655 24 21.2655C20.6027 21.2655 17.4164 20.9025 14.7429 20.2642C13.1498 19.8839 11.6824 19.3925 10.4436 18.7877V34.1275C10.4515 34.1545 10.5427 34.4867 11.379 35.027C12.298 35.6207 13.7492 36.2054 15.6717 36.6644C18.0007 37.2205 20.8712 37.5564 24 37.5564C27.1288 37.5564 29.9993 37.2205 32.3283 36.6644C34.2508 36.2054 35.702 35.6207 36.621 35.027C37.4573 34.4867 37.5485 34.1546 37.5563 34.1275V18.7877ZM41.5563 13.8546V34.1455C41.5563 36.1078 40.158 37.5042 38.7915 38.3869C37.3498 39.3182 35.4192 40.0389 33.2571 40.5551C30.5836 41.1934 27.3973 41.5564 24 41.5564C20.6027 41.5564 17.4164 41.1934 14.7429 40.5551C12.5808 40.0389 10.6502 39.3182 9.20848 38.3869C7.84205 37.5042 6.44365 36.1078 6.44365 34.1455L6.44365 13.8546C6.44365 12.2684 7.37223 11.0454 8.39581 10.2036C9.43325 9.3505 10.8137 8.67141 12.343 8.13948C15.4203 7.06909 19.5418 6.44366 24 6.44366C28.4582 6.44366 32.5797 7.06909 35.657 8.13948C37.1863 8.67141 38.5667 9.3505 39.6042 10.2036C40.6278 11.0454 41.5563 12.2684 41.5563 13.8546Z"
                fill="currentColor"
                fillRule="evenodd"
              ></path>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">EstateMarket</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            className="text-sm font-medium hover:text-[#13daec] transition-colors hidden sm:block"
            href="#"
          >
            Agent Finder
          </Link>
          <Link
            className="text-sm font-medium hover:text-[#13daec] transition-colors hidden sm:block"
            href="#"
          >
            Help
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row">
        {/* Left Side: Form Container */}
        <div className="w-full md:w-1/2 lg:w-[520px] xl:w-[600px] flex flex-col items-center justify-center p-6 md:p-12 lg:p-16 bg-white dark:bg-[#151f20] relative z-10 shadow-xl md:shadow-none">
          <div className="w-full max-w-sm">
            {/* Headings */}
            <div className="mb-8 text-center md:text-left">
              <h1 className="text-3xl font-black tracking-tight mb-2 text-[#111718] dark:text-white">
                Welcome back
              </h1>
              <p className="text-[#618689] dark:text-[#a0b0b2] text-sm md:text-base">
                Log in to access your saved searches and favorite homes.
              </p>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#f0f4f4] dark:bg-[#1e2a2c] rounded-lg mb-8">
              <button className="flex items-center justify-center py-2.5 px-4 text-sm font-bold bg-white dark:bg-[#2a3638] text-[#111718] dark:text-white rounded shadow-sm transition-all">
                Sign In
              </button>
              <button className="flex items-center justify-center py-2.5 px-4 text-sm font-medium text-[#618689] hover:text-[#111718] dark:text-[#8a9ea0] dark:hover:text-white rounded transition-all">
                New Account
              </button>
            </div>

            {/* Form Fields */}
            <form className="flex flex-col gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#111718] dark:text-white">
                  Email address
                </span>
                <div className="relative group">
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-white dark:bg-[#1e2a2c] border border-[#dbe5e6] dark:border-[#2f3e40] text-[#111718] dark:text-white placeholder-[#618689] focus:outline-none focus:ring-2 focus:ring-[#13daec]/50 focus:border-[#13daec] transition-all duration-200"
                    placeholder="Enter your email"
                    required
                    type="email"
                  />
                  <div className="absolute right-4 top-3 text-[#618689]">
                    <span className="material-symbols-outlined text-[20px]">
                      mail
                    </span>
                  </div>
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#111718] dark:text-white">
                    Password
                  </span>
                  <Link
                    className="text-xs font-bold text-[#13daec] hover:text-[#13daec]/80 transition-colors"
                    href="#"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative group">
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-white dark:bg-[#1e2a2c] border border-[#dbe5e6] dark:border-[#2f3e40] text-[#111718] dark:text-white placeholder-[#618689] focus:outline-none focus:ring-2 focus:ring-[#13daec]/50 focus:border-[#13daec] transition-all duration-200"
                    placeholder="Enter your password"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute right-3 top-3 text-[#618689] hover:text-[#111718] dark:hover:text-white transition-colors p-0.5"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </label>

              <button
                className="w-full h-12 mt-2 bg-[#13daec] hover:bg-[#0bc0d1] text-[#111718] font-bold rounded-lg shadow-lg shadow-[#13daec]/20 transition-all transform active:scale-[0.98]"
                type="submit"
              >
                Sign In
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex py-6 items-center">
              <div className="flex-grow border-t border-[#dbe5e6] dark:border-[#2f3e40]"></div>
              <span className="flex-shrink-0 mx-4 text-xs font-medium text-[#618689] uppercase tracking-wider">
                Or continue with
              </span>
              <div className="flex-grow border-t border-[#dbe5e6] dark:border-[#2f3e40]"></div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
              <button
                className="flex items-center justify-center gap-2 h-11 px-4 border border-[#dbe5e6] dark:border-[#2f3e40] rounded-lg bg-white dark:bg-[#1e2a2c] hover:bg-[#f8f9fa] dark:hover:bg-[#253234] transition-colors text-sm font-medium text-[#111718] dark:text-white"
                type="button"
              >
                <img
                  alt="Google"
                  className="w-5 h-5"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWReAsGvZLc-6HaAfcwCg0GmDLG1T1smh2LAkKZGVkJVCR2BgNn-eJ3jCtAdXKR_GFN3mZI8X1z7-WIzYSl9ye6YYz5bJo-wYWfLLCVi2YNTewMFhbvxG7smhMgysv1JKt7uGyPUXZ4Fg0wJA70skEPwr6SVsOeCnFT1B8bSYF4CTnqdqvbHehA2btwHZD5nPlc6ypeyDhNN7hGQ62TdQ5u6gj87hOlSDxbhxaCzZ8VJmFbKqVz0wV92WbLhiSXcMu2AWHrmL5Ek6l"
                />
                <span>Google</span>
              </button>
              <button
                className="flex items-center justify-center gap-2 h-11 px-4 border border-[#dbe5e6] dark:border-[#2f3e40] rounded-lg bg-white dark:bg-[#1e2a2c] hover:bg-[#f8f9fa] dark:hover:bg-[#253234] transition-colors text-sm font-medium text-[#111718] dark:text-white"
                type="button"
              >
                <img
                  alt="Facebook"
                  className="w-5 h-5"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDa-SNPLTxn02hmrcz5PZT1ryn8N8aNRRp4rL52r07wwMjaU-kYI1C-9lWINu1qlOfftMxXJmJG8-SuNTJ0DU-HoVV5ZOjJH-WJnmvn3FNIfOQnEz-j0X7hTFUcQtTymymd9zr3Y1HOCbubfuziP9ex__eH5Nx-3_RX7h1dm_DvZMd_ID9ALufAlIk6uNS9d_ksf722TVVeAslrIpcQz4kcFMQyf5djgkzyHA2zXjwd5vCefMM2rg247UgDeQpD__cXLC4rFgyx9R1"
                />
                <span>Facebook</span>
              </button>
            </div>

            <p className="mt-8 text-center text-xs text-[#618689]">
              By signing in, you agree to our{" "}
              <Link
                className="text-[#111718] dark:text-white underline hover:text-[#13daec] transition-colors"
                href="#"
              >
                Terms of Use
              </Link>
              {" "}and{" "}
              <Link
                className="text-[#111718] dark:text-white underline hover:text-[#13daec] transition-colors"
                href="#"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Right Side: Hero Image */}
        <div className="hidden md:block flex-1 relative bg-gray-100 overflow-hidden">
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10 pointer-events-none"></div>

          {/* Background Image */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDECsTvg0C9hRuoaQW0NrLWaJ7hSLk7MdMwZHmVHiN7Bbin-mDkpoP7jpc9RFmZgqzcF23Q6F5_5JGG9_vv8TRXd88A0Hbc9fpyCVzoUQ8ilAOlLe4SrQOeAAIXldoFGRsoDZf1tj3nYAycY29w6hbPIsjbO2zzt-qx8RlZcG5zv0k2eAE2yFGVfUB2MMv881o2EPOoGSD_EHRTAY4L2IXfbCv9YGkFw_SYglL1ngnCm9DrMpVeFBifO6DteBe4F8KEeKqZgKQXFmUU')",
            }}
          ></div>

          {/* Floating Card / Testimonial */}
          <div className="absolute bottom-10 left-10 right-10 z-20 hidden lg:block">
            <div className="bg-white/95 dark:bg-[#151f20]/95 backdrop-blur-sm p-6 rounded-xl shadow-2xl max-w-md border-l-4 border-[#13daec]">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#13daec]/10 rounded-full text-[#13daec]">
                  <span className="material-symbols-outlined">
                    real_estate_agent
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#111718] dark:text-white mb-1">
                    Find your perfect place
                  </h3>
                  <p className="text-sm text-[#618689] dark:text-[#a0b0b2] leading-relaxed">
                    &quot;EstateMarket helped me find a rental in days, not weeks.
                    The alerts are lightning fast!&quot;
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#111718] dark:text-white">
                    <span className="material-symbols-outlined text-yellow-500 text-sm">
                      star
                    </span>
                    <span>4.9/5 Rating from 12k+ users</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
