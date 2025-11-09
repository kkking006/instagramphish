"use client";

import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function InstagramLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("All fields are required!");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      toast.success(data.message || "User stored successfully");
      setUsername("");
      setPassword("");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-center" />
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left phone mockup */}
        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-80 h-[581px]">
            <div
              className="absolute inset-0 bg-[url('https://www.instagram.com/static/images/homepage/phones/home-phones.png/1dc085cdb87d.png')] bg-contain bg-no-repeat"
            >
              <div
                className="absolute top-[26px] right-[112px] w-[250px] h-[538px] bg-[url('https://www.instagram.com/static/images/homepage/screenshots/screenshot1.png/fdfe239b7c9f.png')] bg-cover bg-center rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right login section */}
        <div className="flex flex-col items-center">
          {/* Login card */}
          <div className="w-[350px] bg-white border border-gray-300 rounded-sm p-8 flex flex-col items-center">
            <h1 className="text-4xl font-['Billabong',cursive] mb-8">Instagram</h1>

            <form className="w-full space-y-4" onSubmit={handleSubmit}>
              <input
                aria-label="Username or email"
                placeholder="Phone number, username, or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm bg-gray-50 text-xs focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder-gray-500"
              />

              <input
                aria-label="Password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm bg-gray-50 text-xs focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder-gray-500"
              />

              <button
                disabled={loading}
                className="w-full py-1.5 rounded-sm text-white text-sm font-semibold bg-blue-400 hover:bg-blue-500 disabled:opacity-60 transition-colors"
                type="submit"
              >
                {loading ? "Please wait..." : "Log in"}
              </button>

              {/* Divider */}
              <div className="flex items-center justify-center my-4">
                <div className="h-px bg-gray-300 flex-1" />
                <div className="px-4 text-xs text-gray-500 font-semibold">OR</div>
                <div className="h-px bg-gray-300 flex-1" />
              </div>

              {/* Facebook login */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full py-1.5 rounded-sm text-sm font-semibold text-blue-900 hover:text-blue-800 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.09 5.66 21.19 10.4 22v-7.03H7.9v-2.9h2.5V9.41c0-2.47 1.48-3.83 3.73-3.83 1.08 0 2.21.2 2.21.2v2.43h-1.24c-1.22 0-1.6.76-1.6 1.54v1.85h2.72l-.44 2.9h-2.28V22C18.34 21.19 22 17.09 22 12.07z" />
                </svg>
                Log in with Facebook
              </button>

              <div className="text-center text-xs mt-4">
                <a href="#" className="text-blue-900 hover:text-blue-800">
                  Forgot password?
                </a>
              </div>
            </form>
          </div>

          {/* Sign up card */}
          <div className="w-[350px] bg-white border border-gray-300 rounded-sm p-5 mt-3 text-sm text-center">
            Don't have an account?{" "}
            <a href="#" className="text-blue-500 font-semibold hover:text-blue-600">
              Sign up
            </a>
          </div>

          {/* Get the app */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-800 mb-4">Get the app.</p>
            <div className="flex items-center justify-center gap-2">
              <a href="#" className="inline-block">
                <img
                  src="https://www.instagram.com/static/images/appstore-install-badges/badge_ios_english-en.png/180ae7a0bcf7.png"
                  alt="Download on App Store"
                  className="h-10"
                />
              </a>
              <a href="#" className="inline-block">
                <img
                  src="https://www.instagram.com/static/images/appstore-install-badges/badge_android_english-en.png/e9cd846dc748.png"
                  alt="Get it on Google Play"
                  className="h-10"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 max-w-4xl w-full px-4">
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
          {[
            "Meta",
            "About",
            "Blog",
            "Jobs",
            "Help",
            "API",
            "Privacy",
            "Terms",
            "Top Accounts",
            "Hashtags",
            "Locations",
            "Instagram Lite",
            "Contact Uploading & Non-Users",
          ].map((item) => (
            <a key={item} href="#" className="hover:underline">
              {item}
            </a>
          ))}
        </div>
        <div className="mt-4 text-center text-xs text-gray-500">
          <select className="bg-transparent border-none text-gray-500 focus:outline-none">
            <option>English</option>
            <option>Español</option>
            <option>Français</option>
          </select>
          <span className="ml-2">© 2025 Instagram from Meta</span>
        </div>
      </footer>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Billabong&display=swap");
      `}</style>
    </div>
  );
}
