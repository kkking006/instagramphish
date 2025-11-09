"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Home() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#fafafa] to-[#e9ecef] dark:from-[#111] dark:to-[#1a1a1a] px-6">
      <div className="flex flex-col items-center text-center bg-white dark:bg-[#0d0d0d] shadow-xl rounded-3xl p-10 max-w-md w-full border border-gray-100 dark:border-gray-800 transition-all">
        {/* Instagram Logo */}
        <div className="flex flex-col items-center space-y-4">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
            alt="Instagram Logo"
            width={80}
            height={80}
            className="rounded-xl"
          />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 font-sans tracking-tight">
            Welcome Back
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Continue with your Instagram account to access the dashboard.
          </p>
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="mt-8 w-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#515BD4] text-white font-semibold py-3 rounded-full shadow-md hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
            alt="Instagram"
            width={20}
            height={20}
            className="rounded-md"
          />
          Login with Instagram
        </button>

        {/* Footer */}
        <p className="mt-8 text-xs text-gray-500 dark:text-gray-400">
          © 2025 Instagram Clone · Powered by Next.js
        </p>
      </div>
    </div>
  );
}
