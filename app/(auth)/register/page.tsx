"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-5">

      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            StudentHub <span className="text-blue-600">AI</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account and start learning smarter.
          </p>
        </div>


        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">

          <h2 className="text-2xl font-semibold text-gray-900">
            Create Account
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-6">
            Register to access StudentHub AI features.
          </p>


          <form className="space-y-5">


            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Full Name
              </label>

              <div className="relative mt-2">
                <FiUser className="absolute left-3 top-3.5 text-gray-400"/>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>



            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email Address
              </label>

              <div className="relative mt-2">
                <FiMail className="absolute left-3 top-3.5 text-gray-400"/>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>



            {/* Password */}
            <div>

              <label className="text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative mt-2">

                <FiLock className="absolute left-3 top-3.5 text-gray-400"/>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  className="w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />


                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {
                    showPassword
                    ? <FiEyeOff/>
                    : <FiEye/>
                  }
                </button>

              </div>


              {/* Strength */}
              <div className="mt-3">

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Password Strength</span>
                  <span className="text-green-600">
                    Strong
                  </span>
                </div>


                <div className="h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                  <div className="h-full w-3/4 bg-green-500 rounded-full"/>
                </div>


              </div>

            </div>




            {/* Confirm Password */}
            <div>

              <label className="text-sm font-medium text-gray-700">
                Confirm Password
              </label>


              <div className="relative mt-2">

                <FiLock className="absolute left-3 top-3.5 text-gray-400"/>

                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />


                <button
                  type="button"
                  onClick={() =>
                    setShowConfirm(!showConfirm)
                  }
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {
                    showConfirm
                    ? <FiEyeOff/>
                    : <FiEye/>
                  }
                </button>

              </div>

            </div>



            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Create Account
            </button>


          </form>



          <p className="text-center text-sm text-gray-500 mt-6">

            Already have an account?

            <Link
              href="/login"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Login
            </Link>

          </p>


        </div>


        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 StudentHub AI. All rights reserved.
        </p>

      </div>

    </div>
  );
}