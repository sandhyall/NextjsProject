// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useCart } from "@/component/Cartcontext";
// import { useRouter } from "next/navigation";

// export default function CartDrawer() {

//   const router = useRouter();

//   const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPriceCents } =
//     useCart();


//   const subtotal = (totalPriceCents / 100).toFixed(2);

//   return (
//     <>

//       <div
//         onClick={() => setIsOpen(false)}
//         aria-hidden={!isOpen}
//         className={`fixed inset-0 bg-[#241B17]/40 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${
//           isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
//         }`}
//       />

  
//       <aside
//         role="dialog"
//         aria-modal="true"
//         aria-label="Shopping cart"
//         className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#F5EFE9] z-50 shadow-[-20px_0_50px_rgba(36,27,23,0.15)] transition-transform duration-300 ease-out flex flex-col ${
//           isOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between px-6 py-6 border-b border-[#E4D9CF]">
//           <h2 className="font-[family-name:var(--font-display)] text-2xl text-[#241B17]">
//             Your Cart
//           </h2>
//           <button
//             type="button"
//             onClick={() => setIsOpen(false)}
//             aria-label="Close cart"
//             className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E4D9CF] text-[#241B17] hover:bg-white transition-colors"
//           >
//             ✕
//           </button>
//         </div>

//         {items.length === 0 ? (
//           <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
//             <p className="font-[family-name:var(--font-display)] italic text-lg text-[#241B17] mb-2">
//               Your cart is empty
//             </p>
//             <p className="text-sm text-[#7A6A5D]">
//               Find a shade you love and add it here.
//             </p>
//           </div>
//         ) : (
//           <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#E4D9CF]">
//             {items.map((item) => (
//               <div key={item.key} className="flex gap-4 py-5">
//                 <div className="relative w-20 h-20 rounded-2xl bg-white border border-[#E4D9CF] shrink-0 overflow-hidden">
//                   <Image
//                     src={item.image || "/placeholder.png"}
//                     alt={item.title}
//                     fill
//                     className="object-contain p-2"
//                     unoptimized
//                   />
//                 </div>

//                 <div className="flex-1 min-w-0">
//                   {item.brand && (
//                     <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6293D]">
//                       {item.brand}
//                     </p>
//                   )}
//                   <Link href={`/products/${item.slug}`} onClick={() => setIsOpen(false)}>
//                     <p className="font-[family-name:var(--font-display)] text-sm text-[#241B17] leading-snug mt-0.5 line-clamp-2 hover:text-[#A6293D] transition-colors">
//                       {item.title}
//                     </p>
//                   </Link>
//                   {item.shade && (
//                     <p className="text-xs text-[#7A6A5D] mt-1">Shade: {item.shade}</p>
//                   )}

//                   <div className="flex items-center justify-between mt-3">
//                     <div className="flex items-center border border-[#E4D9CF] rounded-full">
//                       <button
//                         type="button"
//                         aria-label="Decrease quantity"
//                         onClick={() => updateQuantity(item.key, item.quantity - 1)}
//                         className="w-7 h-7 flex items-center justify-center text-[#241B17] hover:text-[#A6293D] transition-colors"
//                       >
//                         −
//                       </button>
//                       <span className="w-6 text-center text-sm text-[#241B17]">
//                         {item.quantity}
//                       </span>
//                       <button
//                         type="button"
//                         aria-label="Increase quantity"
//                         onClick={() => updateQuantity(item.key, item.quantity + 1)}
//                         className="w-7 h-7 flex items-center justify-center text-[#241B17] hover:text-[#A6293D] transition-colors"
//                       >
//                         +
//                       </button>
//                     </div>

//                     <span className="font-[family-name:var(--font-display)] italic text-sm text-[#241B17]">
//                       ${((item.priceInUSD * item.quantity) / 100).toFixed(2)}
//                     </span>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => removeItem(item.key)}
//                     className="text-[11px] text-[#7A6A5D] underline underline-offset-4 decoration-[#D9A79C] hover:text-[#A6293D] transition-colors mt-2"
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {items.length > 0 && (
//           <div className="px-6 py-6 border-t border-[#E4D9CF]">
//             <div className="flex items-center justify-between mb-4">
//               <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#241B17]">
//                 Subtotal
//               </span>
//               <span className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17]">
//                 ${subtotal}
//               </span>
//             </div>
//            <button
//   type="button"
//   onClick={() => {
//     setIsOpen(false);
//     router.push("/checkout");
//   }}
//   className="w-full bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200"
// >
//   Checkout
// </button>
//             <p className="text-[11px] text-[#7A6A5D] text-center mt-3">
//               Shipping and taxes calculated at checkout.
//             </p>
//           </div>
//         )}
//       </aside>
//     </>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, useCartUI } from "@/component/Cartcontext";

export default function CartDrawer() {
  const { cart, removeItem, incrementItem, decrementItem, isLoading } = useCart();
  const { isOpen, setIsOpen } = useCartUI();

  const items = cart?.items || [];
  const subtotal = ((cart?.subtotal || 0) / 100).toFixed(2);

  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
        className={`fixed inset-0 bg-[#241B17]/40 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#F5EFE9] z-50 shadow-[-20px_0_50px_rgba(36,27,23,0.15)] transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6 border-b border-[#E4D9CF]">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[#241B17]">
            Your Cart
          </h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E4D9CF] text-[#241B17] hover:bg-white transition-colors"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p className="font-[family-name:var(--font-display)] italic text-lg text-[#241B17] mb-2">
              Your cart is empty
            </p>
            <p className="text-sm text-[#7A6A5D]">
              Find a shade you love and add it here.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#E4D9CF]">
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
                <div key={item.id || `${item.product}-${item.variant || ""}`} className="flex gap-4 py-5">
                  <div className="relative w-20 h-20 rounded-2xl bg-white border border-[#E4D9CF] shrink-0 overflow-hidden">
                    <Image
                      src={image}
                      alt={product?.title || "Product"}
                      fill
                      className="object-contain p-2"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    {product?.brand && (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6293D]">
                        {product.brand}
                      </p>
                    )}
                    <Link
                      href={product?.slug ? `/products/${product.slug}` : "#"}
                      onClick={() => setIsOpen(false)}
                    >
                      <p className="font-[family-name:var(--font-display)] text-sm text-[#241B17] leading-snug mt-0.5 line-clamp-2 hover:text-[#A6293D] transition-colors">
                        {product?.title || "Product"}
                      </p>
                    </Link>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#E4D9CF] rounded-full">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          disabled={isLoading}
                          onClick={() => decrementItem(item.id)}
                          className="w-7 h-7 flex items-center justify-center text-[#241B17] hover:text-[#A6293D] transition-colors disabled:opacity-50"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm text-[#241B17]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={isLoading}
                          onClick={() => incrementItem(item.id)}
                          className="w-7 h-7 flex items-center justify-center text-[#241B17] hover:text-[#A6293D] transition-colors disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>

                      {linePrice && (
                        <span className="font-[family-name:var(--font-display)] italic text-sm text-[#241B17]">
                          ${linePrice}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => removeItem(item.id)}
                      className="text-[11px] text-[#7A6A5D] underline underline-offset-4 decoration-[#D9A79C] hover:text-[#A6293D] transition-colors mt-2 disabled:opacity-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-[#E4D9CF]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#241B17]">
                Subtotal
              </span>
              <span className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17]">
                ${subtotal}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200"
            >
              Checkout
            </Link>
            <p className="text-[11px] text-[#7A6A5D] text-center mt-3">
              Shipping and taxes calculated at checkout.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}