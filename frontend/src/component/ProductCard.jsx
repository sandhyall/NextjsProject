import React from "react";
import Image from "next/image";
import { FaStar, FaChevronLeft } from "react-icons/fa";

const products = [
  {
    id: 1,
    brand: "Supergoop!",
    name: "Glowscreen SPF 40 Sunscreen with Hyaluronic Acid + Niacinamide",
    colors: "4 colors",
    rating: 4.5,
    reviews: "5775",
    salePrice: "$30.40",
    originalPrice: "$38.00",
    image: "/image1.png",
  },
  {
    id: 2,
    brand: "e.l.f. Cosmetics",
    name: "Halo Glow Liquid Filter",
    colors: "12 colors",
    rating: 4.5,
    reviews: "9999",
    salePrice: "$14.00",
    originalPrice: "$16.00",
    image: "/image2.png",
  },
  {
    id: 3,
    brand: "FENTY BEAUTY by Rihanna",
    name: "Pro Filt'r Instant Retouch Concealer",
    colors: "50 colors",
    rating: 3.9,
    reviews: "195",
    salePrice: "$15.00",
    originalPrice: "$30.00",
    image: "/image3.png",
  },
  {
    id: 4,
    brand: "Supergoop!",
    name: "PLAY Everyday Lotion SPF 50 Sunscreen with Sunflower Extract",
    colors: "5 sizes",
    rating: 4.5,
    reviews: "2316",
    salePrice: "$12.00 - $46.40",
    originalPrice: "$15.00 - $58.00",
    image: "/image4.png",
  },
];

export default function ProductGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Deals for you</h2>
          <p className="text-sm text-gray-500 mt-0.5">4 items</p>
        </div>
      </div>

      <div className="relative">
        <button className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition">
          <FaChevronLeft size={14} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#FAF8F5] border border-gray-100 rounded-lg p-4 flex flex-col justify-between relative hover:shadow-md transition"
            >
              <span className="absolute top-4 left-4 text-xs font-semibold text-gray-800 uppercase tracking-wider">
                Sale
              </span>

              <div className="w-full h-48 relative my-6 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={250}
                  height={250}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="flex flex-col flex-grow">
                <span className="text-xs text-gray-500 mb-1">
                  {product.colors}
                </span>

                <h3 className="text-xs font-bold text-gray-900 tracking-wide uppercase">
                  {product.brand}
                </h3>
                <p className="text-sm text-gray-800 line-clamp-2 mt-0.5 mb-2">
                  {product.name}
                </p>

                <div className="flex items-center gap-1 text-xs text-gray-700 mb-3">
                  <div className="flex text-black">
                    <FaStar size={12} />
                  </div>
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-gray-500">({product.reviews})</span>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-base font-bold text-pink-600">
                    {product.salePrice}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {product.originalPrice}
                  </span>
                </div>
              </div>

              <button className="w-full bg-black text-white text-xs font-bold py-3 rounded-full hover:bg-gray-800 transition tracking-wider uppercase">
                Add to bag
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
