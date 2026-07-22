// "use client";

// import { useCart } from "@/component/Cartcontext"

// export default function CartIcon() {
//   const { totalItems, setIsOpen } = useCart();

//   return (
//     <button
//       type="button"
//       onClick={() => setIsOpen(true)}
//       aria-label={`Open cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
//       className="relative w-10 h-10 flex items-center justify-center rounded-full border border-[#E4D9CF] text-[#241B17] hover:bg-white transition-colors"
//     >
//       <svg
//         width="18"
//         height="18"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.75"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       >
//         <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
//         <path d="M3 6h18" />
//         <path d="M16 10a4 4 0 0 1-8 0" />
//       </svg>
//       {totalItems > 0 && (
//         <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A6293D] text-[#F5EFE9] text-[10px] font-semibold flex items-center justify-center">
//           {totalItems}
//         </span>
//       )}
//     </button>
//   );
// }

"use client";

import { useCart, useCartUI } from "@/component/Cartcontext";

export default function CartIcon() {
  const { cart } = useCart();
  const { setIsOpen } = useCartUI();

  const totalItems = (cart?.items || []).reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label={`Open cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
      className="relative w-10 h-10 flex items-center justify-center rounded-full border border-[#E4D9CF] text-[#241B17] hover:bg-white transition-colors"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A6293D] text-[#F5EFE9] text-[10px] font-semibold flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );
}