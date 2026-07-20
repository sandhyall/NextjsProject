import React from "react";
import Image from "next/image";
import { FaStar, FaChevronLeft } from "react-icons/fa";

const products = [
  {
    id: 1,
    brand: "MEGAN THEE STALLION",
    name: "Hot Girl Summer Eau de Parfum",
    colors: "2 sizes",
    rating: 4.2,
    reviews: "278",
    salePrice: "$29.00 - $84.00",
    originalPrice: "",
    image: "/image5.png",
  },
  {
    id: 2,
    brand: "Tarte",
    name: "CC Color-Correcting Tinted Serum",
    colors: "6 colors",
    rating: 3.9,
    reviews: "33",
    salePrice: "$42.00",
    originalPrice: "",
    image: "/image6.png",
  },
  {
    id: 3,
    brand: "KHLOÉ KARDASHIAN",
    name: "XO Blue Eau de Parfum",
    colors: "2 sizes",
    rating: 4.8,
    reviews: "912",
    salePrice: "$32.00 - $80.00",
    originalPrice: "",
    image: "/image7.png",
  },
  {
    id: 4,
    brand: "Morphe",
    name: "ChromaPlus 6-Pan Eyeshadow Palette",
    colors: "9 colors",
    rating: 4.7,
    reviews: "1491",
    salePrice: "$9.60 - $16.00",
    originalPrice: "$16.00",
    image: "/image8.png",
  },
];

export default function NewArrival() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">News for you</h2>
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
                New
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
