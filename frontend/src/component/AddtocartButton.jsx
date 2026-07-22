// "use client";

// import { useState } from "react";
// import { useCart } from "@/component/Cartcontext";

// export default function AddToCartButton({ product, formattedPrice }) {
//   const { addItem } = useCart();
//   const [status, setStatus] = useState("idle"); 

//   const handleClick = () => {
//     addItem(product, 1);
//     setStatus("added");
//     window.setTimeout(() => setStatus("idle"), 1800);
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleClick}
//       aria-live="polite"
//       className={`w-full text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 transition-all duration-200 active:scale-[0.98] shadow-[0_10px_24px_rgba(166,41,61,0.25)] ${
//         status === "added"
//           ? "bg-[#241B17] text-[#F5EFE9]"
//           : "bg-[#A6293D] text-[#F5EFE9] hover:bg-[#241B17]"
//       }`}
//     >
//       {status === "added" ? "Added to Cart ✓" : `Add to Cart — $${formattedPrice}`}
//     </button>
//   );
// }

"use client";

import { useState } from "react";
import { useCart, useCartUI } from "@/component/Cartcontext";

// productId: the Payload product document's id (required)
// variantId: pass this if the product has variants (e.g. a shade) and the
//            person has picked one — omit for simple products
export default function AddToCartButton({
  productId,
  variantId,
  formattedPrice,
}) {
  const { addItem, isLoading } = useCart();
  const { setIsOpen } = useCartUI();
  const [justAdded, setJustAdded] = useState(false);

  const handleClick = async () => {
    await addItem({
      product: productId,
      ...(variantId && { variant: variantId }),
    });
    setJustAdded(true);
    setIsOpen(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      aria-live="polite"
      className={`w-full text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 transition-all duration-200 active:scale-[0.98] shadow-[0_10px_24px_rgba(166,41,61,0.25)] disabled:opacity-60 disabled:cursor-not-allowed ${
        justAdded
          ? "bg-[#241B17] text-[#F5EFE9]"
          : "bg-[#A6293D] text-[#F5EFE9] hover:bg-[#241B17]"
      }`}
    >
      {isLoading
        ? "Adding…"
        : justAdded
          ? "Added to Cart ✓"
          : `Add to Cart — $${formattedPrice}`}
    </button>
  );
}