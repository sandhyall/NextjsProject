// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Fraunces, Inter } from "next/font/google";
// import { useCart } from "@/component/Cartcontext";
// import CheckoutForm from "@/component/Checkout";

// const fraunces = Fraunces({
//   subsets: ["latin"],
//   variable: "--font-display",
//   axes: ["opsz", "SOFT", "WONK"],
//   style: ["normal", "italic"],
// });
// const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

// export default function CheckoutPage() {
//   const { cart } = useCart();
//   const items = cart?.items || [];
//   const subtotal = ((cart?.subtotal || 0) / 100).toFixed(2);

//   return (
//     <main
//       className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F5EFE9]`}
//     >
//       <nav className="mb-10 text-[11px] text-[#7A6A5D] uppercase tracking-[0.2em] flex items-center gap-2">
//         <Link href="/" className="hover:text-[#A6293D] transition-colors">
//           Home
//         </Link>
//         <span className="text-[#D9A79C]">/</span>
//         <span className="text-[#241B17] font-semibold">Checkout</span>
//       </nav>

//       <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#241B17] tracking-tight mb-12">
//         Checkout
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">
//         <div className="order-2 lg:order-1">
//           <CheckoutForm />
//         </div>

//         <div className="order-1 lg:order-2 bg-white border border-[#E4D9CF] rounded-[24px] p-6 lg:sticky lg:top-16">
//           <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#241B17] mb-5">
//             Order Summary
//           </h2>

//           {items.length === 0 ? (
//             <p className="text-sm text-[#7A6A5D]">Your cart is empty.</p>
//           ) : (
//             <div className="divide-y divide-[#E4D9CF]">
//               {items.map((item) => {
//                 const product =
//                   typeof item.product === "object" ? item.product : null;
//                 const image = product?.gallery?.[0]?.image?.url
//                   ? `http://localhost:3001${product.gallery[0].image.url}`
//                   : "/placeholder.png";
//                 const linePrice = product?.priceInUSD
//                   ? ((product.priceInUSD * item.quantity) / 100).toFixed(2)
//                   : null;

//                 return (
//                   <div
//                     key={item.id || `${item.product}-${item.variant || ""}`}
//                     className="flex gap-4 py-4"
//                   >
//                     <div className="relative w-16 h-16 rounded-xl bg-[#F5EFE9] border border-[#E4D9CF] shrink-0 overflow-hidden">
//                       <Image
//                         src={image}
//                         alt={product?.title || "Product"}
//                         fill
//                         className="object-contain p-2"
//                         unoptimized
//                       />
//                       <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#241B17] text-[#F5EFE9] text-[10px] font-semibold flex items-center justify-center">
//                         {item.quantity}
//                       </span>
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="font-[family-name:var(--font-display)] text-sm text-[#241B17] leading-snug line-clamp-2">
//                         {product?.title || "Product"}
//                       </p>
//                       {linePrice && (
//                         <p className="text-xs text-[#7A6A5D] mt-1">${linePrice}</p>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}

//           <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#E4D9CF]">
//             <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#241B17]">
//               Subtotal
//             </span>
//             <span className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17]">
//               ${subtotal}
//             </span>
//           </div>
//           <p className="text-[11px] text-[#7A6A5D] mt-2">
//             Shipping and taxes calculated at checkout.
//           </p>
//         </div>
//       </div>
//     </main>
//   );
// }

// 


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Fraunces, Inter } from "next/font/google";
// import { useCart } from "@/component/Cartcontext";
// import CheckoutForm from "@/component/Checkout";

// const fraunces = Fraunces({
//   subsets: ["latin"],
//   variable: "--font-display",
//   axes: ["opsz", "SOFT", "WONK"],
//   style: ["normal", "italic"],
// });
// const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

// export default function CheckoutPage() {
//   const { cart } = useCart();
//   const items = cart?.items || [];
//   const subtotal = ((cart?.subtotal || 0) / 100).toFixed(2);

//   return (
//     <main
//       className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F5EFE9]`}
//     >
//       <nav className="mb-10 text-[11px] text-[#7A6A5D] uppercase tracking-[0.2em] flex items-center gap-2">
//         <Link href="/" className="hover:text-[#A6293D] transition-colors">
//           Home
//         </Link>
//         <span className="text-[#D9A79C]">/</span>
//         <span className="text-[#241B17] font-semibold">Checkout</span>
//       </nav>

//       <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#241B17] tracking-tight mb-12">
//         Checkout
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">
//         <div className="order-2 lg:order-1">
//           <CheckoutForm />
//         </div>

//         <div className="order-1 lg:order-2 bg-white border border-[#E4D9CF] rounded-[24px] p-6 lg:sticky lg:top-16">
//           <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#241B17] mb-5">
//             Order Summary
//           </h2>

//           {items.length === 0 ? (
//             <p className="text-sm text-[#7A6A5D]">Your cart is empty.</p>
//           ) : (
//             <div className="divide-y divide-[#E4D9CF]">
//               {items.map((item) => {
//                 const product =
//                   typeof item.product === "object" ? item.product : null;
//                 const image = product?.gallery?.[0]?.image?.url
//                   ? `http://localhost:3001${product.gallery[0].image.url}`
//                   : "/placeholder.png";
//                 const linePrice = product?.priceInUSD
//                   ? ((product.priceInUSD * item.quantity) / 100).toFixed(2)
//                   : null;

//                 return (
//                   <div
//                     key={item.id || `${item.product}-${item.variant || ""}`}
//                     className="flex gap-4 py-4"
//                   >
//                     <div className="relative w-16 h-16 rounded-xl bg-[#F5EFE9] border border-[#E4D9CF] shrink-0 overflow-hidden">
//                       <Image
//                         src={image}
//                         alt={product?.title || "Product"}
//                         fill
//                         className="object-contain p-2"
//                         unoptimized
//                       />
//                       <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#241B17] text-[#F5EFE9] text-[10px] font-semibold flex items-center justify-center">
//                         {item.quantity}
//                       </span>
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="font-[family-name:var(--font-display)] text-sm text-[#241B17] leading-snug line-clamp-2">
//                         {product?.title || "Product"}
//                       </p>
//                       {linePrice && (
//                         <p className="text-xs text-[#7A6A5D] mt-1">${linePrice}</p>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}

//           <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#E4D9CF]">
//             <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#241B17]">
//               Subtotal
//             </span>
//             <span className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17]">
//               ${subtotal}
//             </span>
//           </div>
//           <p className="text-[11px] text-[#7A6A5D] mt-2">
//             Shipping and taxes calculated at checkout.
//           </p>
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";
import { useCart } from "@/component/Cartcontext";
import CheckoutForm from "@/component/Checkout";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function CheckoutPage() {
  const { cart } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);

  // Once an order is placed, freeze the summary on that snapshot instead
  // of the live cart (which gets cleared right after the order succeeds).
  const orderData = placedOrder || cart;
  const items = orderData?.items || [];
  const subtotal = ((orderData?.subtotal || 0) / 100).toFixed(2);

  return (
    <main
      className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F5EFE9]`}
    >
      <nav className="mb-10 text-[11px] text-[#7A6A5D] uppercase tracking-[0.2em] flex items-center gap-2">
        <Link href="/" className="hover:text-[#A6293D] transition-colors">
          Home
        </Link>
        <span className="text-[#D9A79C]">/</span>
        <span className="text-[#241B17] font-semibold">Checkout</span>
      </nav>

      <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#241B17] tracking-tight mb-12">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">
        <div className="order-2 lg:order-1">
          <CheckoutForm onOrderPlaced={setPlacedOrder} />
        </div>

        <div className="order-1 lg:order-2 bg-white border border-[#E4D9CF] rounded-[24px] p-6 lg:sticky lg:top-16">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#241B17] mb-5">
            Order Summary
          </h2>

          {items.length === 0 ? (
            <p className="text-sm text-[#7A6A5D]">Your cart is empty.</p>
          ) : (
            <div className="divide-y divide-[#E4D9CF]">
              {items.map((item) => {
                const product =
                  typeof item.product === "object" ? item.product : null;
                const image = product?.gallery?.[0]?.image?.url
                  ? `http://localhost:3001${product.gallery[0].image.url}`
                  : "/placeholder.png";
                const linePrice = product?.priceInUSD
                  ? ((product.priceInUSD * item.quantity) / 100).toFixed(2)
                  : null;

                return (
                  <div
                    key={item.id || `${item.product}-${item.variant || ""}`}
                    className="flex gap-4 py-4"
                  >
                    <div className="relative w-16 h-16 rounded-xl bg-[#F5EFE9] border border-[#E4D9CF] shrink-0 overflow-hidden">
                      <Image
                        src={image}
                        alt={product?.title || "Product"}
                        fill
                        className="object-contain p-2"
                        unoptimized
                      />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#241B17] text-[#F5EFE9] text-[10px] font-semibold flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-[family-name:var(--font-display)] text-sm text-[#241B17] leading-snug line-clamp-2">
                        {product?.title || "Product"}
                      </p>
                      {linePrice && (
                        <p className="text-xs text-[#7A6A5D] mt-1">${linePrice}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#E4D9CF]">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#241B17]">
              Subtotal
            </span>
            <span className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17]">
              ${subtotal}
            </span>
          </div>
          <p className="text-[11px] text-[#7A6A5D] mt-2">
            Shipping and taxes calculated at checkout.
          </p>
        </div>
      </div>
    </main>
  );
}