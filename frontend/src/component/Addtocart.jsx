"use client";

import { useState } from "react";
import { useCart } from "@/component/Cartcontext";

export default function AddToBagButton({ product, formattedPrice }) {
  const { addItem } = useCart();
  const [status, setStatus] = useState("idle");

  const handleClick = () => {
    addItem(product, 1);
    setStatus("added");
    window.setTimeout(() => setStatus("idle"), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-live="polite"
      className={`w-full text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 transition-all duration-200 active:scale-[0.98] shadow-[0_10px_24px_rgba(166,41,61,0.25)] ${
        status === "added"
          ? "bg-[#241B17] text-[#F5EFE9]"
          : "bg-[#A6293D] text-[#F5EFE9] hover:bg-[#241B17]"
      }`}
    >
      {status === "added" ? "Added to Bag ✓" : `Add to Bag — $${formattedPrice}`}
    </button>
  );
}