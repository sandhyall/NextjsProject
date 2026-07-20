import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";

const Hero = () => {
  return (
    <div className="w-full">
      <section className="relative w-full h-[500px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero.png"
          alt="Makeup Hero"
          fill
          priority
          className="object-cover object-center scale-105 animate-pulse duration-1000"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-medium mb-6 uppercase tracking-widest text-red-200">
            <Sparkles className="w-4 h-4 text-red-400" />
            New Summer Collection 2026
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight mb-6 drop-shadow-lg leading-none">
            Beauty <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-pink-500">
              Essentials
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-200 mb-8 font-light drop-shadow leading-relaxed">
            Discover premium, cruelty-free makeup products expertly crafted to
            enhance your natural glow and elevate your everyday look.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-base font-semibold rounded-xl shadow-xl hover:shadow-red-600/30 transition-all duration-300 transform hover:-translate-y-0.5 group"
            >
              Shop Makeup
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/collections"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300"
            >
              Explore Looks
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 text-neutral-300 py-6 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-xl bg-neutral-800/50">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">
                Free Express Shipping
              </h4>
              <p className="text-xs text-neutral-400">On all orders over $50</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-xl bg-neutral-800/50">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">
                100% Cruelty-Free
              </h4>
              <p className="text-xs text-neutral-400">
                Ethically sourced ingredients
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-xl bg-neutral-800/50">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">
                Easy 30-Day Returns
              </h4>
              <p className="text-xs text-neutral-400">
                Hassle-free shade exchanges
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
