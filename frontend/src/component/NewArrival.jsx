"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function NewArrival() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch("http://localhost:3001/api/products?depth=2");

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data.docs || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="h-8 bg-gray-200 rounded-md w-48 animate-pulse" />
          <div className="flex gap-2">
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-[#FAF8F5] rounded-2xl p-4 border border-gray-100 h-[420px] animate-pulse flex flex-col justify-between"
            >
              <div className="w-full h-48 bg-gray-200 rounded-xl" />
              <div className="space-y-3 mt-4">
                <div className="h-3 bg-gray-200 rounded w-1/4" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-pink-600 mb-1 block">
            Curated For You
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            New Arrivals
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            aria-label="Previous products"
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all duration-200"
          >
            <FaChevronLeft size={12} />
          </button>
          <button
            aria-label="Next products"
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all duration-200"
          >
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const imageUrl = product.gallery?.[0]?.image?.url
            ? `http://localhost:3001${product.gallery[0].image.url}`
            : "/placeholder.png";

          const formattedPrice = product.priceInUSD
            ? (product.priceInUSD / 100).toFixed(2)
            : null;
          const isSale = Boolean(product.originalPrice);

          return (
            <div
              key={product.id}
              className="group bg-[#FAF8F5] rounded-2xl p-5 border border-gray-100/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
                <span className="bg-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-md tracking-wider">
                  {product.saleLabel || "New"}
                </span>
              </div>

              <Link
                href={`/products/${product.slug }`}
                className="block relative w-full h-52 my-3 overflow-hidden"
              >
                <Image
                  src={imageUrl}
                  alt={product.title || "Product image"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
              </Link>

              <div className="flex flex-col flex-grow">
                {product.colors && (
                  <span className="text-xs font-medium text-gray-400 tracking-wide uppercase mb-1">
                    {product.colors}
                  </span>
                )}

                {product.brand && (
                  <h3 className="uppercase font-bold text-xs text-gray-500 tracking-wider">
                    {product.brand}
                  </h3>
                )}

                <Link href={`/products/${product.slug }`}>
                  <h2 className="font-semibold text-gray-900 text-sm mt-1 line-clamp-2 hover:text-pink-600 transition-colors">
                    {product.title}
                  </h2>
                </Link>

                {product.rating && (
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <div className="flex items-center text-yellow-400">
                      <FaStar size={11} />
                    </div>
                    <span className="text-xs font-bold text-gray-800">
                      {product.rating}
                    </span>
                    {product.reviews && (
                      <span className="text-xs text-gray-400">
                        ({product.reviews})
                      </span>
                    )}
                  </div>
                )}

                <div className="flex items-baseline gap-2.5 mt-3 mb-4">
                  {formattedPrice && (
                    <span className="text-lg font-extrabold text-gray-900">
                      ${formattedPrice}
                    </span>
                  )}
                  {isSale && (
                    <span className="text-xs font-medium line-through text-gray-400">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              <button
                className="w-full bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl py-3.5 hover:bg-pink-600 active:scale-[0.98] transition-all duration-200 shadow-sm"
                onClick={() => {
                  console.log("Added to bag:", product.slug);
                }}
              >
                Add to Bag
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
