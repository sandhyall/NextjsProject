import React from "react";
import Image from "next/image";
import Link from "next/link";

const Discount = () => {
  return (
    <div className="relative h-[250px] w-full  flex items-center">
      <Image
        src="/discount.png"
        alt="Makeup Hero"
        fill
        priority
        className="object-cover object-center scale-100 animate-pulse duration-1000"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-black/60" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-left text-white w-full">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-medium mb-6 uppercase tracking-widest text-red-200">
          Up to 30% off only in this app
        </div>

        <p className="text-lg md:text-xl font-medium mb-6 max-w-xl text-gray-200">
          On selected skincare and makeup product brands. Limited time offer.
        </p>

        <Link
          href="/download"
          className="inline-block bg-white text-black font-semibold px-6 py-3 rounded-lg transition-all hover:bg-gray-100 shadow-lg"
        >
          Get this app
        </Link>
      </div>
    </div>
  );
};

export default Discount;
