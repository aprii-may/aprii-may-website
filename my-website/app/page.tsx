"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen items-center justify-center bg-pink-200">
      <button
        onClick={() => setCount(count + 1)}
        className="rounded-xl bg-purple-600 px-6 py-3 text-2xl font-bold text-white"
      >
        Clicked {count} times
      </button>
    </main>
  );
}