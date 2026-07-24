"use client";

import { FiBell } from "react-icons/fi";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-center gap-2 px-4 text-sm font-medium">
        <FiBell className="h-4 w-4" />

        <span>
          🚀 Welcome to <strong>StudentHub AI</strong> — Your AI-powered learning
          companion.
        </span>
      </div>
    </div>
  );
}