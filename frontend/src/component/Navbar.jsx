import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, User, Heart } from "lucide-react";

const navItems = [
  "Shop",
  "New",
  "Brands",
  "Sales",
  "Discover",
  "Service & Event",
//   "Minerals",
//   "Highlighter",
//   "Lipstick",
//   "Lip Gloss",
//   "Contour",
//   "Concealer",
];

const Navbar = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="bg-neutral-900 text-white text-xs font-medium py-2 px-4 text-center tracking-wide">
        Free shipping on all orders over $50. Shop the new Minerals collection!
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="Brand Logo"
            width={120}
            height={34}
            priority
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-5 order-last lg:order-none">
          <button
            aria-label="Search"
            className="text-gray-700 hover:text-black transition-colors p-1"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            aria-label="Wishlist"
            className="text-gray-700 hover:text-black transition-colors p-1 hidden sm:block"
          >
            <Heart className="w-5 h-5" />
          </button>
          <button
            aria-label="Account"
            className="text-gray-700 hover:text-black transition-colors p-1 hidden sm:block"
          >
            <User className="w-5 h-5" />
          </button>
          <button
            aria-label="Shopping Bag"
            className="relative text-gray-700 hover:text-black transition-colors p-1"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-neutral-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </nav>

      <div className="border-t border-gray-100 bg-gray-50/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar py-3 scroll-smooth">
            {navItems.map((item) => {
              const href = `/${item.toLowerCase().replace(/\s+/g, "-")}`;

              return (
                <Link
                  key={item}
                  href={href}
                  className="text-gray-600 text-xs uppercase tracking-wider font-semibold whitespace-nowrap hover:text-neutral-900 transition-colors relative py-1 group"
                >
                  {item}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-900 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
