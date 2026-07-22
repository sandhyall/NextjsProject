// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { FaStar } from "react-icons/fa";
// import { Fraunces, Inter } from "next/font/google";

// // Display serif carries the editorial-beauty voice; Inter stays out of the way
// // for body copy, labels, and price data.
// const fraunces = Fraunces({
//   subsets: ["latin"],
//   variable: "--font-display",
//   axes: ["opsz", "SOFT", "WONK"],
//   style: ["normal", "italic"],
// });
// const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

// // --- Design tokens ---------------------------------------------------
// // canvas   #F5EFE9  warm porcelain — a nod to the product's own skin-tint base
// // ink      #241B17  deep espresso-brown, warmer than pure black
// // berry    #A6293D  the "flush" accent — one lipstick-deep color of intent
// // dusk     #D9A79C  soft rose, secondary highlight / hover states
// // hairline #E4D9CF  quiet warm-neutral dividers
// // -----------------------------------------------------------------------

// export default async function ProductPage({ params }) {
//   const { slug } = await params;

//   let product = null;
//   let relatedProducts = [];

//   try {
//     const res = await fetch(
//       `http://localhost:3001/api/products?where[slug][equals]=${slug}&depth=2`,
//       { cache: "no-store" },
//     );
//     if (res.ok) {
//       const data = await res.json();
//       product = data.docs?.[0] || null;
//     }

//     const relatedRes = await fetch(
//       `http://localhost:3001/api/products?limit=4&depth=2`,
//       { cache: "no-store" },
//     );
//     if (relatedRes.ok) {
//       const relatedData = await relatedRes.json();
//       relatedProducts = relatedData.docs?.filter((p) => p.slug !== slug) || [];
//     }
//   } catch (err) {
//     console.error("Failed to fetch product details:", err);
//   }

//   const imageUrl = product?.gallery?.[0]?.image?.url
//     ? `http://localhost:3001${product.gallery[0].image.url}`
//     : "/placeholder.png";

//   const formattedPrice = product?.priceInUSD
//     ? (product.priceInUSD / 100).toFixed(2)
//     : "48.00";

//   const getPlainTextFromLexical = (richTextObj) => {
//     if (!richTextObj) return "";
//     if (typeof richTextObj === "string") return richTextObj;
//     try {
//       const children = richTextObj?.root?.children;
//       if (Array.isArray(children)) {
//         return children
//           .map((node) => node?.children?.map((c) => c?.text).join(""))
//           .join(" ");
//       }
//     } catch (e) {
//       console.error("Error parsing rich text description", e);
//     }
//     return "";
//   };

//   const productDescription = getPlainTextFromLexical(product?.description);

//   // Shade ribbon — a continuous strip rather than a grid of dots, closer to
//   // how a foundation shade-finder actually reads: a spectrum you scan across.
//   const shades = [
//     { hex: "#FDE1C9", name: "Porcelain" },
//     { hex: "#F7D1B3", name: "Shell" },
//     { hex: "#ECC19C", name: "Linen" },
//     { hex: "#E3B187", name: "Sand" },
//     { hex: "#D7A174", name: "Wheat" },
//     { hex: "#C99163", name: "Honey" },
//     { hex: "#BA8255", name: "Amber" },
//     { hex: "#A87247", name: "Bom Bom ST5" },
//     { hex: "#9E683E", name: "Toffee" },
//     { hex: "#8E5A35", name: "Caramel" },
//     { hex: "#B58563", name: "Nutmeg" },
//     { hex: "#A17150", name: "Chestnut" },
//     { hex: "#8F6041", name: "Umber" },
//     { hex: "#7D5033", name: "Bronze" },
//     { hex: "#6E4226", name: "Mahogany" },
//     { hex: "#5E371F", name: "Espresso" },
//     { hex: "#4D2C19", name: "Cocoa" },
//     { hex: "#3D2113", name: "Java" },
//     { hex: "#33190E", name: "Ebony" },
//     { hex: "#29130A", name: "Deep Ebony" },
//   ];
//   const selectedIndex = 7;

//   return (
//     <main
//       className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F5EFE9]`}
//     >
//       <nav className="mb-10 text-[11px] text-[#7A6A5D] uppercase tracking-[0.2em] flex items-center gap-2">
//         <Link href="/" className="hover:text-[#A6293D] transition-colors">
//           Home
//         </Link>
//         <span className="text-[#D9A79C]">/</span>
//         <span className="text-[#241B17] font-semibold">{slug}</span>
//       </nav>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
//         {/* Image column */}
//         <div
//           className="lg:sticky lg:top-16 rounded-[28px] p-8 lg:p-14 border border-[#E4D9CF] relative flex items-center justify-center min-h-[460px] lg:min-h-[600px] overflow-hidden"
//           style={{
//             background:
//               "radial-gradient(120% 100% at 50% 15%, #FFFFFF 0%, #F5EFE9 55%, #EDE0D6 100%)",
//           }}
//         >
//           <div className="absolute top-6 left-6 z-10">
//             <span className="inline-block bg-transparent border border-[#A6293D] text-[#A6293D] text-[10px] font-[family-name:var(--font-display)] italic px-4 py-1.5 rounded-full tracking-wide">
//               {product?.saleLabel || "New Arrival"}
//             </span>
//           </div>

//           <div className="relative w-full h-[360px] lg:h-[460px]">
//             <Image
//               src={imageUrl}
//               alt={product?.title || "Product detail image"}
//               fill
//               className="object-contain drop-shadow-[0_30px_40px_rgba(36,27,23,0.12)]"
//               unoptimized
//               priority
//             />
//           </div>
//         </div>

//         {/* Content column */}
//         <div className="flex flex-col">
//           {product?.brand && (
//             <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-3">
//               {product.brand}
//             </span>
//           )}

//           <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.75rem] text-[#241B17] tracking-tight leading-[1.08]">
//             {product?.title ||
//               "Super Serum Skin Tint SPF 40 — Hydrating Foundation"}
//           </h1>

//           <p className="mt-5 text-[15px] leading-relaxed text-[#5A4C42] max-w-md">
//             {productDescription || "No description available for this product."}
//           </p>

//           <div className="flex items-center gap-2 mt-5">
//             <FaStar size={11} className="text-[#A6293D] fill-current" />
//             <span className="text-sm font-semibold text-[#241B17]">
//               {product?.rating || "4.4"}
//             </span>
//             <span className="text-xs text-[#7A6A5D] underline underline-offset-4 decoration-[#D9A79C] font-medium cursor-pointer">
//               {product?.reviews || "6,589"} reviews
//             </span>
//           </div>

//           <div className="mt-7 mb-8">
//             <div className="font-[family-name:var(--font-display)] italic text-4xl text-[#241B17] tracking-tight">
//               ${formattedPrice}
//             </div>
//             <p className="text-xs text-[#7A6A5D] mt-2 flex items-center gap-1.5">
//               or 4 payments of ${(Number(formattedPrice) / 4).toFixed(2)} with{" "}
//               <span className="font-semibold text-[#5A4C42]">Afterpay</span> or{" "}
//               <span className="font-semibold text-[#5A4C42]">Klarna</span>
//             </p>
//           </div>

//           <hr className="border-[#E4D9CF]" />

//           {/* Signature: shade ribbon */}
//           <div className="py-7">
//             <div className="flex justify-between items-baseline mb-4">
//               <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#241B17]">
//                 Shade
//               </span>
//               <button
//                 type="button"
//                 className="text-[11px] font-semibold text-[#A6293D] underline underline-offset-4 decoration-[#D9A79C] hover:text-[#241B17] transition-colors"
//               >
//                 Find your shade →
//               </button>
//             </div>

//             <div className="flex w-full h-11 rounded-full overflow-hidden border border-[#E4D9CF]">
//               {shades.map((shade, index) => (
//                 <button
//                   key={shade.hex}
//                   type="button"
//                   aria-label={shade.name}
//                   aria-pressed={index === selectedIndex}
//                   className={`flex-1 relative transition-all duration-200 ease-out hover:flex-[2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6293D] focus-visible:ring-offset-2 ${
//                     index === selectedIndex ? "flex-[2.2]" : ""
//                   }`}
//                   style={{ backgroundColor: shade.hex }}
//                 >
//                   {index === selectedIndex && (
//                     <span className="absolute inset-x-0 top-0 h-1.5 bg-[#241B17]" />
//                   )}
//                 </button>
//               ))}
//             </div>

//             <div className="flex justify-between items-center mt-3">
//               <span className="font-[family-name:var(--font-display)] italic text-sm text-[#241B17]">
//                 {shades[selectedIndex].name}
//                 <span className="font-[family-name:var(--font-body)] not-italic text-[#7A6A5D]">
//                   {" "}
//                   — light, neutral undertone
//                 </span>
//               </span>
//               <span className="text-xs text-[#7A6A5D] font-medium">
//                 {product?.colors || "1.0 oz"}
//               </span>
//             </div>
//           </div>

//           <hr className="border-[#E4D9CF] mb-8" />

//           <button
//             type="button"
//             className="w-full bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 shadow-[0_10px_24px_rgba(166,41,61,0.25)]"
//           >
//             Add to Bag — ${formattedPrice}
//           </button>
//         </div>
//       </div>

//       {relatedProducts.length > 0 && (
//         <section className="mt-28 border-t border-[#E4D9CF] pt-16">
//           <div className="flex items-end justify-between mb-10">
//             <div>
//               <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-2 block">
//                 Complete Your Look
//               </span>
//               <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#241B17] tracking-tight">
//                 You May Also Like
//               </h2>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {relatedProducts.map((relProduct) => {
//               const relImageUrl = relProduct.gallery?.[0]?.image?.url
//                 ? `http://localhost:3001${relProduct.gallery[0].image.url}`
//                 : "/placeholder.png";
//               const relFormattedPrice = relProduct.priceInUSD
//                 ? (relProduct.priceInUSD / 100).toFixed(2)
//                 : null;

//               return (
//                 <div
//                   key={relProduct.id}
//                   className="group bg-white rounded-[24px] p-6 border border-[#E4D9CF] hover:border-[#D9A79C] hover:shadow-[0_18px_36px_rgba(36,27,23,0.08)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
//                 >
//                   <div className="absolute top-5 left-5 z-10">
//                     <span className="bg-[#241B17]/90 backdrop-blur-md text-[#F5EFE9] text-[10px] font-semibold uppercase px-3 py-1.5 rounded-full tracking-widest">
//                       {relProduct.saleLabel || "Popular"}
//                     </span>
//                   </div>

//                   <Link
//                     href={`/products/${relProduct.slug || relProduct.id}`}
//                     className="block relative w-full h-56 my-2 overflow-hidden rounded-2xl bg-[#F5EFE9]/60 flex items-center justify-center"
//                   >
//                     <Image
//                       src={relImageUrl}
//                       alt={relProduct.title || "Related product image"}
//                       fill
//                       className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
//                       unoptimized
//                     />
//                   </Link>

//                   <div className="flex flex-col flex-grow mt-2">
//                     {relProduct.brand && (
//                       <h3 className="uppercase font-semibold text-[11px] text-[#A6293D] tracking-wider">
//                         {relProduct.brand}
//                       </h3>
//                     )}

//                     <Link href={`/products/${relProduct.slug || relProduct.id}`}>
//                       <h4 className="font-[family-name:var(--font-display)] text-[#241B17] text-base mt-1.5 line-clamp-2 hover:text-[#A6293D] transition-colors leading-snug">
//                         {relProduct.title}
//                       </h4>
//                     </Link>

//                     <div className="flex items-baseline gap-2.5 mt-3 mb-5">
//                       {relFormattedPrice && (
//                         <span className="font-[family-name:var(--font-display)] italic text-xl text-[#241B17] tracking-tight">
//                           ${relFormattedPrice}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   <Link
//                     href={`/products/${relProduct.slug || relProduct.id}`}
//                     className="w-full text-center bg-[#241B17] text-[#F5EFE9] text-xs font-semibold uppercase tracking-widest rounded-full py-3.5 hover:bg-[#A6293D] active:scale-[0.98] transition-all duration-200 block"
//                   >
//                     View Product
//                   </Link>
//                 </div>
//               );
//             })}
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { Fraunces, Inter } from "next/font/google";
import AddToBagButton from "@/component/AddtocartButton";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export default async function ProductPage({ params }) {
  const { slug } = await params;

  let product = null;
  let relatedProducts = [];

  try {
    const res = await fetch(
      `http://localhost:3001/api/products?where[slug][equals]=${slug}&depth=2`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const data = await res.json();
      product = data.docs?.[0] || null;
    }

    const relatedRes = await fetch(
      `http://localhost:3001/api/products?limit=4&depth=2`,
      { cache: "no-store" },
    );
    if (relatedRes.ok) {
      const relatedData = await relatedRes.json();
      relatedProducts = relatedData.docs?.filter((p) => p.slug !== slug) || [];
    }
  } catch (err) {
    console.error("Failed to fetch product details:", err);
  }

  const imageUrl = product?.gallery?.[0]?.image?.url
    ? `http://localhost:3001${product.gallery[0].image.url}`
    : "/placeholder.png";

  const formattedPrice = product?.priceInUSD
    ? (product.priceInUSD / 100).toFixed(2)
    : "48.00";

  const getPlainTextFromLexical = (richTextObj) => {
    if (!richTextObj) return "";
    if (typeof richTextObj === "string") return richTextObj;
    try {
      const children = richTextObj?.root?.children;
      if (Array.isArray(children)) {
        return children
          .map((node) => node?.children?.map((c) => c?.text).join(""))
          .join(" ");
      }
    } catch (e) {
      console.error("Error parsing rich text description", e);
    }
    return "";
  };

  const productDescription = getPlainTextFromLexical(product?.description);

  const shades = [
    { hex: "#FDE1C9", name: "Porcelain" },
    { hex: "#F7D1B3", name: "Shell" },
    { hex: "#ECC19C", name: "Linen" },
    { hex: "#E3B187", name: "Sand" },
    { hex: "#D7A174", name: "Wheat" },
    { hex: "#C99163", name: "Honey" },
    { hex: "#BA8255", name: "Amber" },
    { hex: "#A87247", name: "Bom Bom ST5" },
    { hex: "#9E683E", name: "Toffee" },
    { hex: "#8E5A35", name: "Caramel" },
    { hex: "#B58563", name: "Nutmeg" },
    { hex: "#A17150", name: "Chestnut" },
    { hex: "#8F6041", name: "Umber" },
    { hex: "#7D5033", name: "Bronze" },
    { hex: "#6E4226", name: "Mahogany" },
    { hex: "#5E371F", name: "Espresso" },
    { hex: "#4D2C19", name: "Cocoa" },
    { hex: "#3D2113", name: "Java" },
    { hex: "#33190E", name: "Ebony" },
    { hex: "#29130A", name: "Deep Ebony" },
  ];
  const selectedIndex = 7;

  const cartProduct = {
    id: product?.id || slug,
    slug: product?.slug || slug,
    title:
      product?.title || "Super Serum Skin Tint SPF 40 — Hydrating Foundation",
    brand: product?.brand || null,
    priceInUSD: product?.priceInUSD || 4800,
    image: imageUrl,
    shade: shades[selectedIndex].name,
  };

  return (
    <main
      className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F5EFE9]`}
    >
      <nav className="mb-10 text-[11px] text-[#7A6A5D] uppercase tracking-[0.2em] flex items-center gap-2">
        <Link href="/" className="hover:text-[#A6293D] transition-colors">
          Home
        </Link>
        <span className="text-[#D9A79C]">/</span>
        <span className="text-[#241B17] font-semibold">{slug}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div
          className="lg:sticky lg:top-16 rounded-[28px] p-8 lg:p-14 border border-[#E4D9CF] relative flex items-center justify-center min-h-[460px] lg:min-h-[600px] overflow-hidden"
          style={{
            background:
              "radial-gradient(120% 100% at 50% 15%, #FFFFFF 0%, #F5EFE9 55%, #EDE0D6 100%)",
          }}
        >
          <div className="absolute top-6 left-6 z-10">
            <span className="inline-block bg-transparent border border-[#A6293D] text-[#A6293D] text-[10px] font-[family-name:var(--font-display)] italic px-4 py-1.5 rounded-full tracking-wide">
              {product?.saleLabel || "New Arrival"}
            </span>
          </div>

          <div className="relative w-full h-[360px] lg:h-[460px]">
            <Image
              src={imageUrl}
              alt={product?.title || "Product detail image"}
              fill
              className="object-contain drop-shadow-[0_30px_40px_rgba(36,27,23,0.12)]"
              unoptimized
              priority
            />
          </div>
        </div>

        <div className="flex flex-col">
          {product?.brand && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-3">
              {product.brand}
            </span>
          )}

          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.75rem] text-[#241B17] tracking-tight leading-[1.08]">
            {product?.title ||
              "Super Serum Skin Tint SPF 40 — Hydrating Foundation"}
          </h1>

          <p className="mt-5 text-[15px] leading-relaxed text-[#5A4C42] max-w-md">
            {productDescription || "No description available for this product."}
          </p>

          <div className="flex items-center gap-2 mt-5">
            <FaStar size={11} className="text-[#A6293D] fill-current" />
            <span className="text-sm font-semibold text-[#241B17]">
              {product?.rating || "4.4"}
            </span>
            <span className="text-xs text-[#7A6A5D] underline underline-offset-4 decoration-[#D9A79C] font-medium cursor-pointer">
              {product?.reviews || "6,589"} reviews
            </span>
          </div>

          <div className="mt-7 mb-8">
            <div className="font-[family-name:var(--font-display)] italic text-4xl text-[#241B17] tracking-tight">
              ${formattedPrice}
            </div>
            <p className="text-xs text-[#7A6A5D] mt-2 flex items-center gap-1.5">
              or 4 payments of ${(Number(formattedPrice) / 4).toFixed(2)} with{" "}
              <span className="font-semibold text-[#5A4C42]">Afterpay</span> or{" "}
              <span className="font-semibold text-[#5A4C42]">Klarna</span>
            </p>
          </div>

          <hr className="border-[#E4D9CF]" />

          <div className="py-7">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#241B17]">
                Shade
              </span>
              <button
                type="button"
                className="text-[11px] font-semibold text-[#A6293D] underline underline-offset-4 decoration-[#D9A79C] hover:text-[#241B17] transition-colors"
              >
                Find your shade →
              </button>
            </div>

            <div className="flex w-full h-11 rounded-full overflow-hidden border border-[#E4D9CF]">
              {shades.map((shade, index) => (
                <button
                  key={shade.hex}
                  type="button"
                  aria-label={shade.name}
                  aria-pressed={index === selectedIndex}
                  className={`flex-1 relative transition-all duration-200 ease-out hover:flex-[2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6293D] focus-visible:ring-offset-2 ${
                    index === selectedIndex ? "flex-[2.2]" : ""
                  }`}
                  style={{ backgroundColor: shade.hex }}
                >
                  {index === selectedIndex && (
                    <span className="absolute inset-x-0 top-0 h-1.5 bg-[#241B17]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mt-3">
              <span className="font-[family-name:var(--font-display)] italic text-sm text-[#241B17]">
                {shades[selectedIndex].name}
                <span className="font-[family-name:var(--font-body)] not-italic text-[#7A6A5D]">
                  {" "}
                  — light, neutral undertone
                </span>
              </span>
              <span className="text-xs text-[#7A6A5D] font-medium">
                {product?.colors || "1.0 oz"}
              </span>
            </div>
          </div>

          <hr className="border-[#E4D9CF] mb-8" />

          <AddToBagButton
            productId={cartProduct.id}
            formattedPrice={formattedPrice}
          />
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-28 border-t border-[#E4D9CF] pt-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-2 block">
                Complete Your Look
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#241B17] tracking-tight">
                You May Also Like
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relProduct) => {
              const relImageUrl = relProduct.gallery?.[0]?.image?.url
                ? `http://localhost:3001${relProduct.gallery[0].image.url}`
                : "/placeholder.png";
              const relFormattedPrice = relProduct.priceInUSD
                ? (relProduct.priceInUSD / 100).toFixed(2)
                : null;

              return (
                <div
                  key={relProduct.id}
                  className="group bg-white rounded-[24px] p-6 border border-[#E4D9CF] hover:border-[#D9A79C] hover:shadow-[0_18px_36px_rgba(36,27,23,0.08)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="absolute top-5 left-5 z-10">
                    <span className="bg-[#241B17]/90 backdrop-blur-md text-[#F5EFE9] text-[10px] font-semibold uppercase px-3 py-1.5 rounded-full tracking-widest">
                      {relProduct.saleLabel || "Popular"}
                    </span>
                  </div>

                  <Link
                    href={`/products/${relProduct.slug || relProduct.id}`}
                    className="block relative w-full h-56 my-2 overflow-hidden rounded-2xl bg-[#F5EFE9]/60 flex items-center justify-center"
                  >
                    <Image
                      src={relImageUrl}
                      alt={relProduct.title || "Related product image"}
                      fill
                      className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
                      unoptimized
                    />
                  </Link>

                  <div className="flex flex-col flex-grow mt-2">
                    {relProduct.brand && (
                      <h3 className="uppercase font-semibold text-[11px] text-[#A6293D] tracking-wider">
                        {relProduct.brand}
                      </h3>
                    )}

                    <Link
                      href={`/products/${relProduct.slug || relProduct.id}`}
                    >
                      <h4 className="font-[family-name:var(--font-display)] text-[#241B17] text-base mt-1.5 line-clamp-2 hover:text-[#A6293D] transition-colors leading-snug">
                        {relProduct.title}
                      </h4>
                    </Link>

                    <div className="flex items-baseline gap-2.5 mt-3 mb-5">
                      {relFormattedPrice && (
                        <span className="font-[family-name:var(--font-display)] italic text-xl text-[#241B17] tracking-tight">
                          ${relFormattedPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/products/${relProduct.slug || relProduct.id}`}
                    className="w-full text-center bg-[#241B17] text-[#F5EFE9] text-xs font-semibold uppercase tracking-widest rounded-full py-3.5 hover:bg-[#A6293D] active:scale-[0.98] transition-all duration-200 block"
                  >
                    View Product
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}