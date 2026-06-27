"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold">Брой кликове: {count}</h2>

      <button
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
        onClick={() => setCount(count + 1)}
      >
        Бутон брояч
      </button>
    </div>
  );
}