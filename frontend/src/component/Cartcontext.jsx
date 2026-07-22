// // "use client";

// // import {
// //   createContext,
// //   useContext,
// //   useState,
// //   useEffect,
// //   useCallback,
// // } from "react";

// // const CartContext = createContext(null);
// // const STORAGE_KEY = "cart";

// // export function CartProvider({ children }) {
// //   const [items, setItems] = useState([]);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [isHydrated, setIsHydrated] = useState(false);

// //   useEffect(() => {
// //     try {
// //       const stored = window.localStorage.getItem(STORAGE_KEY);
// //       if (stored) setItems(JSON.parse(stored));
// //     } catch (err) {
// //       console.error("Failed to read cart from storage:", err);
// //     }
// //     setIsHydrated(true);
// //   }, []);

// //   useEffect(() => {
// //     if (!isHydrated) return;
// //     try {
// //       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
// //     } catch (err) {
// //       console.error("Failed to save cart to storage:", err);
// //     }
// //   }, [items, isHydrated]);

// //   const addItem = useCallback((product, quantity = 1) => {
// //     setItems((prev) => {
// //       const key = `${product.id}-${product.shade || "default"}`;
// //       const existing = prev.find((i) => i.key === key);
// //       if (existing) {
// //         return prev.map((i) =>
// //           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
// //         );
// //       }
// //       return [...prev, { key, quantity, ...product }];
// //     });
// //     setIsOpen(true);
// //   }, []);

// //   const removeItem = useCallback((key) => {
// //     setItems((prev) => prev.filter((i) => i.key !== key));
// //   }, []);

// //   const updateQuantity = useCallback((key, quantity) => {
// //     setItems((prev) => {
// //       if (quantity <= 0) return prev.filter((i) => i.key !== key);
// //       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
// //     });
// //   }, []);

// //   const clearCart = useCallback(() => setItems([]), []);

// //   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
// //   const totalPriceCents = items.reduce(
// //     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
// //     0,
// //   );

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         items,
// //         addItem,
// //         removeItem,
// //         updateQuantity,
// //         clearCart,
// //         totalItems,
// //         totalPriceCents,
// //         isOpen,
// //         setIsOpen,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }

// // export function useCart() {
// //   const ctx = useContext(CartContext);
// //   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
// //   return ctx;
// // }
// // "use client";

// // import {
// //   createContext,
// //   useContext,
// //   useState,
// //   useEffect,
// //   useCallback,
// // } from "react";

// // const CartContext = createContext(null);
// // const STORAGE_KEY = "cart";

// // export function CartProvider({ children }) {
// //   const [items, setItems] = useState([]);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [isHydrated, setIsHydrated] = useState(false);

// //   useEffect(() => {
// //     try {
// //       const stored = window.localStorage.getItem(STORAGE_KEY);
// //       if (stored) setItems(JSON.parse(stored));
// //     } catch (err) {
// //       console.error("Failed to read cart from storage:", err);
// //     }
// //     setIsHydrated(true);
// //   }, []);

// //   useEffect(() => {
// //     if (!isHydrated) return;
// //     try {
// //       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
// //     } catch (err) {
// //       console.error("Failed to save cart to storage:", err);
// //     }
// //   }, [items, isHydrated]);

// //   const addItem = useCallback((product, quantity = 1) => {
// //     setItems((prev) => {
// //       const key = `${product.id}-${product.shade || "default"}`;
// //       const existing = prev.find((i) => i.key === key);
// //       if (existing) {
// //         return prev.map((i) =>
// //           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
// //         );
// //       }
// //       return [...prev, { key, quantity, ...product }];
// //     });
// //     setIsOpen(true);
// //   }, []);

// //   const removeItem = useCallback((key) => {
// //     setItems((prev) => prev.filter((i) => i.key !== key));
// //   }, []);

// //   const updateQuantity = useCallback((key, quantity) => {
// //     setItems((prev) => {
// //       if (quantity <= 0) return prev.filter((i) => i.key !== key);
// //       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
// //     });
// //   }, []);

// //   const clearCart = useCallback(() => setItems([]), []);

// //   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
// //   const totalPriceCents = items.reduce(
// //     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
// //     0,
// //   );

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         items,
// //         addItem,
// //         removeItem,
// //         updateQuantity,
// //         clearCart,
// //         totalItems,
// //         totalPriceCents,
// //         isOpen,
// //         setIsOpen,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }

// // export function useCart() {
// //   const ctx = useContext(CartContext);
// //   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
// //   return ctx;
// // }
// // "use client";

// // import {
// //   createContext,
// //   useContext,
// //   useState,
// //   useEffect,
// //   useCallback,
// // } from "react";

// // const CartContext = createContext(null);
// // const STORAGE_KEY = "cart";

// // export function CartProvider({ children }) {
// //   const [items, setItems] = useState([]);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [isHydrated, setIsHydrated] = useState(false);

// //   useEffect(() => {
// //     try {
// //       const stored = window.localStorage.getItem(STORAGE_KEY);
// //       if (stored) setItems(JSON.parse(stored));
// //     } catch (err) {
// //       console.error("Failed to read cart from storage:", err);
// //     }
// //     setIsHydrated(true);
// //   }, []);

// //   useEffect(() => {
// //     if (!isHydrated) return;
// //     try {
// //       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
// //     } catch (err) {
// //       console.error("Failed to save cart to storage:", err);
// //     }
// //   }, [items, isHydrated]);

// //   const addItem = useCallback((product, quantity = 1) => {
// //     setItems((prev) => {
// //       const key = `${product.id}-${product.shade || "default"}`;
// //       const existing = prev.find((i) => i.key === key);
// //       if (existing) {
// //         return prev.map((i) =>
// //           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
// //         );
// //       }
// //       return [...prev, { key, quantity, ...product }];
// //     });
// //     setIsOpen(true);
// //   }, []);

// //   const removeItem = useCallback((key) => {
// //     setItems((prev) => prev.filter((i) => i.key !== key));
// //   }, []);

// //   const updateQuantity = useCallback((key, quantity) => {
// //     setItems((prev) => {
// //       if (quantity <= 0) return prev.filter((i) => i.key !== key);
// //       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
// //     });
// //   }, []);

// //   const clearCart = useCallback(() => setItems([]), []);

// //   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
// //   const totalPriceCents = items.reduce(
// //     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
// //     0,
// //   );

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         items,
// //         addItem,
// //         removeItem,
// //         updateQuantity,
// //         clearCart,
// //         totalItems,
// //         totalPriceCents,
// //         isOpen,
// //         setIsOpen,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }

// // export function useCart() {
// //   const ctx = useContext(CartContext);
// //   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
// //   return ctx;
// // }
// "use client";

// import { createContext, useContext, useState } from "react";
// import {
//   EcommerceProvider,
//   useCart as usePayloadCart,
// } from "@payloadcms/plugin-ecommerce/client/react";

// // Payload's ecommerce plugin already owns the real cart (synced to your
// // database via the carts collection). This file no longer keeps its own
// // cart state — it wraps EcommerceProvider and re-exports its useCart hook,
// // plus a tiny separate context just for "is the drawer open" UI state,
// // which Payload's hook doesn't track for you.

// const CartUIContext = createContext(null);

// export function CartProvider({ children }) {
//   return (
//     <EcommerceProvider
//       // depth: 2 so cart.items[].product comes back populated (title, price)
//       // AND its nested gallery[].image relation resolves to a full media doc
//       // with a real .url — depth 1 would leave that image field as just an
//       // unresolved ID string, which is why images weren't showing.
//       api={{
//         apiRoute: "http://localhost:3001/api",
//         cartsFetchQuery: {
//           depth: 2,
//           // The plugin's default populate config only pulls priceInUSD off
//           // the related product/variant — not enough for the drawer/checkout
//           // summary to show a real title, brand, or image. Add those fields
//           // here so cart.items[].product comes back fully populated.
//           populate: {
//             products: {
//               title: true,
//               slug: true,
//               brand: true,
//               priceInUSD: true,
//               gallery: true,
//             },
//             variants: {
//               options: true,
//               priceInUSD: true,
//             },
//           },
//         },
//       }}
//     >
//       <CartUIProvider>{children}</CartUIProvider>
//     </EcommerceProvider>
//   );
// }

// function CartUIProvider({ children }) {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <CartUIContext.Provider value={{ isOpen, setIsOpen }}>
//       {children}
//     </CartUIContext.Provider>
//   );
// }

// export function useCartUI() {
//   const ctx = useContext(CartUIContext);
//   if (!ctx) throw new Error("useCartUI must be used within a <CartProvider>");
//   return ctx;
// }

// // Re-export Payload's cart hook under the name the rest of the app already
// // imports (`useCart` from "@/component/Cartcontext"), so nothing else needs
// // to change its import path.
// export { usePayloadCart as useCart };

// "use client";

// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from "react";

// const CartContext = createContext(null);
// const STORAGE_KEY = "cart";

// export function CartProvider({ children }) {
//   const [items, setItems] = useState([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [isHydrated, setIsHydrated] = useState(false);

//   useEffect(() => {
//     try {
//       const stored = window.localStorage.getItem(STORAGE_KEY);
//       if (stored) setItems(JSON.parse(stored));
//     } catch (err) {
//       console.error("Failed to read cart from storage:", err);
//     }
//     setIsHydrated(true);
//   }, []);

//   useEffect(() => {
//     if (!isHydrated) return;
//     try {
//       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
//     } catch (err) {
//       console.error("Failed to save cart to storage:", err);
//     }
//   }, [items, isHydrated]);

//   const addItem = useCallback((product, quantity = 1) => {
//     setItems((prev) => {
//       const key = `${product.id}-${product.shade || "default"}`;
//       const existing = prev.find((i) => i.key === key);
//       if (existing) {
//         return prev.map((i) =>
//           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
//         );
//       }
//       return [...prev, { key, quantity, ...product }];
//     });
//     setIsOpen(true);
//   }, []);

//   const removeItem = useCallback((key) => {
//     setItems((prev) => prev.filter((i) => i.key !== key));
//   }, []);

//   const updateQuantity = useCallback((key, quantity) => {
//     setItems((prev) => {
//       if (quantity <= 0) return prev.filter((i) => i.key !== key);
//       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
//     });
//   }, []);

//   const clearCart = useCallback(() => setItems([]), []);

//   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
//   const totalPriceCents = items.reduce(
//     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
//     0,
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         addItem,
//         removeItem,
//         updateQuantity,
//         clearCart,
//         totalItems,
//         totalPriceCents,
//         isOpen,
//         setIsOpen,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const ctx = useContext(CartContext);
//   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
//   return ctx;
// }
// "use client";

// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from "react";

// const CartContext = createContext(null);
// const STORAGE_KEY = "cart";

// export function CartProvider({ children }) {
//   const [items, setItems] = useState([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [isHydrated, setIsHydrated] = useState(false);

//   useEffect(() => {
//     try {
//       const stored = window.localStorage.getItem(STORAGE_KEY);
//       if (stored) setItems(JSON.parse(stored));
//     } catch (err) {
//       console.error("Failed to read cart from storage:", err);
//     }
//     setIsHydrated(true);
//   }, []);

//   useEffect(() => {
//     if (!isHydrated) return;
//     try {
//       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
//     } catch (err) {
//       console.error("Failed to save cart to storage:", err);
//     }
//   }, [items, isHydrated]);

//   const addItem = useCallback((product, quantity = 1) => {
//     setItems((prev) => {
//       const key = `${product.id}-${product.shade || "default"}`;
//       const existing = prev.find((i) => i.key === key);
//       if (existing) {
//         return prev.map((i) =>
//           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
//         );
//       }
//       return [...prev, { key, quantity, ...product }];
//     });
//     setIsOpen(true);
//   }, []);

//   const removeItem = useCallback((key) => {
//     setItems((prev) => prev.filter((i) => i.key !== key));
//   }, []);

//   const updateQuantity = useCallback((key, quantity) => {
//     setItems((prev) => {
//       if (quantity <= 0) return prev.filter((i) => i.key !== key);
//       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
//     });
//   }, []);

//   const clearCart = useCallback(() => setItems([]), []);

//   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
//   const totalPriceCents = items.reduce(
//     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
//     0,
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         addItem,
//         removeItem,
//         updateQuantity,
//         clearCart,
//         totalItems,
//         totalPriceCents,
//         isOpen,
//         setIsOpen,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const ctx = useContext(CartContext);
//   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
//   return ctx;
// }
// "use client";

// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from "react";

// const CartContext = createContext(null);
// const STORAGE_KEY = "cart";

// export function CartProvider({ children }) {
//   const [items, setItems] = useState([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [isHydrated, setIsHydrated] = useState(false);

//   useEffect(() => {
//     try {
//       const stored = window.localStorage.getItem(STORAGE_KEY);
//       if (stored) setItems(JSON.parse(stored));
//     } catch (err) {
//       console.error("Failed to read cart from storage:", err);
//     }
//     setIsHydrated(true);
//   }, []);

//   useEffect(() => {
//     if (!isHydrated) return;
//     try {
//       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
//     } catch (err) {
//       console.error("Failed to save cart to storage:", err);
//     }
//   }, [items, isHydrated]);

//   const addItem = useCallback((product, quantity = 1) => {
//     setItems((prev) => {
//       const key = `${product.id}-${product.shade || "default"}`;
//       const existing = prev.find((i) => i.key === key);
//       if (existing) {
//         return prev.map((i) =>
//           i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
//         );
//       }
//       return [...prev, { key, quantity, ...product }];
//     });
//     setIsOpen(true);
//   }, []);

//   const removeItem = useCallback((key) => {
//     setItems((prev) => prev.filter((i) => i.key !== key));
//   }, []);

//   const updateQuantity = useCallback((key, quantity) => {
//     setItems((prev) => {
//       if (quantity <= 0) return prev.filter((i) => i.key !== key);
//       return prev.map((i) => (i.key === key ? { ...i, quantity } : i));
//     });
//   }, []);

//   const clearCart = useCallback(() => setItems([]), []);

//   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
//   const totalPriceCents = items.reduce(
//     (sum, i) => sum + (i.priceInUSD || 0) * i.quantity,
//     0,
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         addItem,
//         removeItem,
//         updateQuantity,
//         clearCart,
//         totalItems,
//         totalPriceCents,
//         isOpen,
//         setIsOpen,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const ctx = useContext(CartContext);
//   if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
//   return ctx;
// }
"use client";

import { createContext, useContext, useState } from "react";
import {
  EcommerceProvider,
  useCart as usePayloadCart,
} from "@payloadcms/plugin-ecommerce/client/react";
import { stripeAdapterClient } from "@payloadcms/plugin-ecommerce/payments/stripe";

// Payload's ecommerce plugin already owns the real cart (synced to your
// database via the carts collection). This file no longer keeps its own
// cart state — it wraps EcommerceProvider and re-exports its useCart hook,
// plus a tiny separate context just for "is the drawer open" UI state,
// which Payload's hook doesn't track for you.

const CartUIContext = createContext(null);

export function CartProvider({ children }) {
  return (
    <EcommerceProvider
      // Registers "stripe" as a valid payment method ID for initiatePayment/
      // confirmOrder calls made from useCart()/usePayments() elsewhere in the
      // app. Without this, the client SDK has no record of "stripe" existing
      // even though the backend plugin config has it configured.
      paymentMethods={[
        stripeAdapterClient({
          publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
        }),
      ]}
      // depth: 2 so cart.items[].product comes back populated (title, price)
      // AND its nested gallery[].image relation resolves to a full media doc
      // with a real .url — depth 1 would leave that image field as just an
      // unresolved ID string, which is why images weren't showing.
      api={{
        apiRoute: "http://localhost:3001/api",
        cartsFetchQuery: {
          depth: 2,
          // The plugin's default populate config only pulls priceInUSD off
          // the related product/variant — not enough for the drawer/checkout
          // summary to show a real title, brand, or image. Add those fields
          // here so cart.items[].product comes back fully populated.
          populate: {
            products: {
              title: true,
              slug: true,
              brand: true,
              priceInUSD: true,
              gallery: true,
            },
            variants: {
              options: true,
              priceInUSD: true,
            },
          },
        },
      }}
    >
      <CartUIProvider>{children}</CartUIProvider>
    </EcommerceProvider>
  );
}

function CartUIProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <CartUIContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </CartUIContext.Provider>
  );
}

export function useCartUI() {
  const ctx = useContext(CartUIContext);
  if (!ctx) throw new Error("useCartUI must be used within a <CartProvider>");
  return ctx;
}

// Re-export Payload's cart hook under the name the rest of the app already
// imports (`useCart` from "@/component/Cartcontext"), so nothing else needs
// to change its import path.
export { usePayloadCart as useCart };