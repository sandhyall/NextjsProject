// // "use client";

// // import { useState } from "react";
// // import { useCart } from "@/component/Cartcontext";

// // const FIELD_CLASSES =
// //   "w-full bg-transparent border-b border-[#E4D9CF] py-3 text-sm text-[#241B17] placeholder:text-[#A69A8E] focus:outline-none focus:border-[#A6293D] transition-colors";

// // export default function CheckoutForm({ onOrderPlaced }) {
// //   const { cart, clearCart } = useCart();

// //   const [email, setEmail] = useState("");
// //   const [address, setAddress] = useState({
// //     firstName: "",
// //     lastName: "",
// //     company: "",
// //     addressLine1: "",
// //     addressLine2: "",
// //     city: "",
// //     state: "",
// //     postalCode: "",
// //     country: "",
// //     phone: "",
// //   });
// //   const [status, setStatus] = useState("idle"); // idle | submitting | success | error
// //   const [errorMessage, setErrorMessage] = useState("");

// //   const items = cart?.items || [];
// //   const isEmpty = items.length === 0;

// //   function updateAddress(field) {
// //     return (e) => setAddress((prev) => ({ ...prev, [field]: e.target.value }));
// //   }

// //   async function handleCheckout(e) {
// //     e.preventDefault();
// //     if (isEmpty || status === "submitting") return;

// //     setStatus("submitting");
// //     setErrorMessage("");

// //     const orderItems = items.map((item) => ({
// //       product:
// //         typeof item.product === "object" ? item.product.id : item.product,
// //       quantity: item.quantity,
// //     }));

// //     const data = {
// //       customerEmail: email,
// //       shippingAddress: address,
// //       items: orderItems,
// //       amount: cart?.subtotal,
// //       currency: "USD",
// //     };

    
// //     const orderSnapshot = {
// //       items,
// //       subtotal: cart?.subtotal || 0,
// //     };

// //     try {
// //       const res = await fetch("http://localhost:3001/api/orders", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         credentials: "include",
// //         body: JSON.stringify(data),
// //       });

// //       if (!res.ok) {
// //         throw new Error(`Order request failed with status ${res.status}`);
// //       }

      
// //       onOrderPlaced?.(orderSnapshot);

// //       await clearCart();
// //       setStatus("success");
// //     } catch (err) {
// //       console.error("Checkout failed:", err);
// //       setErrorMessage(
// //         "Something went wrong placing your order. Please try again.",
// //       );
// //       setStatus("error");
// //     }
// //   }

// //   if (status === "success") {
// //     return (
// //       <div className="flex flex-col items-center text-center py-16 px-6 border border-[#E4D9CF] rounded-[24px] bg-white">
// //         <span className="w-14 h-14 rounded-full bg-[#A6293D] text-[#F5EFE9] flex items-center justify-center text-2xl mb-5">
// //           ✓
// //         </span>
// //         <h2 className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17] mb-2">
// //           Order placed
// //         </h2>
// //         <p className="text-sm text-[#7A6A5D] max-w-xs">
// //           A confirmation is on its way to {email || "your email"}. Thank you for
// //           shopping with us.
// //         </p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <form onSubmit={handleCheckout} noValidate>
// //       <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-6">
// //         Contact &amp; Shipping
// //       </h2>

// //       <div className="space-y-5">
// //         <input
// //           type="email"
// //           required
// //           className={FIELD_CLASSES}
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <div className="grid grid-cols-2 gap-5">
// //           <input
// //             type="text"
// //             required
// //             className={FIELD_CLASSES}
// //             placeholder="First name"
// //             value={address.firstName}
// //             onChange={updateAddress("firstName")}
// //           />
// //           <input
// //             type="text"
// //             required
// //             className={FIELD_CLASSES}
// //             placeholder="Last name"
// //             value={address.lastName}
// //             onChange={updateAddress("lastName")}
// //           />
// //         </div>

// //         <input
// //           type="tel"
// //           className={FIELD_CLASSES}
// //           placeholder="Phone"
// //           value={address.phone}
// //           onChange={updateAddress("phone")}
// //         />

// //         <input
// //           type="text"
// //           className={FIELD_CLASSES}
// //           placeholder="Company (optional)"
// //           value={address.company}
// //           onChange={updateAddress("company")}
// //         />

// //         <input
// //           type="text"
// //           required
// //           className={FIELD_CLASSES}
// //           placeholder="Address line 1"
// //           value={address.addressLine1}
// //           onChange={updateAddress("addressLine1")}
// //         />

// //         <input
// //           type="text"
// //           className={FIELD_CLASSES}
// //           placeholder="Address line 2 (optional)"
// //           value={address.addressLine2}
// //           onChange={updateAddress("addressLine2")}
// //         />

// //         <div className="grid grid-cols-3 gap-5">
// //           <input
// //             type="text"
// //             required
// //             className={FIELD_CLASSES}
// //             placeholder="City"
// //             value={address.city}
// //             onChange={updateAddress("city")}
// //           />
// //           <input
// //             type="text"
// //             className={FIELD_CLASSES}
// //             placeholder="State"
// //             value={address.state}
// //             onChange={updateAddress("state")}
// //           />
// //           <input
// //             type="text"
// //             required
// //             className={FIELD_CLASSES}
// //             placeholder="ZIP"
// //             value={address.postalCode}
// //             onChange={updateAddress("postalCode")}
// //           />
// //         </div>

// //         <input
// //           type="text"
// //           required
// //           className={FIELD_CLASSES}
// //           placeholder="Country"
// //           value={address.country}
// //           onChange={updateAddress("country")}
// //         />
// //       </div>

// //       {status === "error" && (
// //         <p className="text-xs text-[#A6293D] mt-4">{errorMessage}</p>
// //       )}

// //       <button
// //         type="submit"
// //         disabled={isEmpty || status === "submitting"}
// //         className="w-full mt-8 bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
// //       >
// //         {status === "submitting"
// //           ? "Placing Order…"
// //           : isEmpty
// //             ? "Your cart is empty"
// //             : "Place Order"}
// //       </button>
// //     </form>
// //   );
// // }
// "use client";

// import { useState } from "react";
// import { useCart } from "@/component/Cartcontext";

// const FIELD_CLASSES =
//   "w-full bg-transparent border-b border-[#E4D9CF] py-3 text-sm text-[#241B17] placeholder:text-[#A69A8E] focus:outline-none focus:border-[#A6293D] transition-colors";

// export default function CheckoutForm({ onOrderPlaced }) {
//   const { cart, clearCart } = useCart();

//   const [email, setEmail] = useState("");
//   const [address, setAddress] = useState({
//     firstName: "",
//     lastName: "",
//     company: "",
//     addressLine1: "",
//     addressLine2: "",
//     city: "",
//     state: "",
//     postalCode: "",
//     country: "",
//     phone: "",
//   });
//   const [status, setStatus] = useState("idle"); // idle | submitting | success | error
//   const [errorMessage, setErrorMessage] = useState("");

//   const items = cart?.items || [];
//   const isEmpty = items.length === 0;

//   function updateAddress(field) {
//     return (e) => setAddress((prev) => ({ ...prev, [field]: e.target.value }));
//   }

//   async function handleCheckout(e) {
//     e.preventDefault();
//     if (isEmpty || status === "submitting") return;

//     setStatus("submitting");
//     setErrorMessage("");

//     const orderItems = items.map((item) => ({
//       product: typeof item.product === "object" ? item.product.id : item.product,
//       quantity: item.quantity,
//     }));

//     // Field names/shape here match the Order collection generated by
//     // @payloadcms/plugin-ecommerce (see payload-types.ts -> Order interface):
//     // amount (not total), shippingAddress with firstName/lastName/addressLine1/
//     // country, no billingAddress field exists on Order.
//     const data = {
//       customerEmail: email,
//       shippingAddress: address,
//       items: orderItems,
//       amount: cart?.subtotal,
//       currency: "USD",
//     };

//     // Snapshot the cart contents BEFORE we clear it, so the order summary
//     // sidebar on the checkout page still has something to render once the
//     // live cart is emptied by clearCart().
//     const orderSnapshot = {
//       items,
//       subtotal: cart?.subtotal || 0,
//     };

//     try {
//       const res = await fetch("http://localhost:3001/api/orders", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify(data),
//       });

//       if (!res.ok) {
//         throw new Error(`Order request failed with status ${res.status}`);
//       }

//       // Report the snapshot up to the parent before clearing the live cart.
//       onOrderPlaced?.(orderSnapshot);

//       await clearCart();
//       setStatus("success");
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       setErrorMessage("Something went wrong placing your order. Please try again.");
//       setStatus("error");
//     }
//   }

//   if (status === "success") {
//     return (
//       <div className="flex flex-col items-center text-center py-16 px-6 border border-[#E4D9CF] rounded-[24px] bg-white">
//         <span className="w-14 h-14 rounded-full bg-[#A6293D] text-[#F5EFE9] flex items-center justify-center text-2xl mb-5">
//           ✓
//         </span>
//         <h2 className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17] mb-2">
//           Order placed
//         </h2>
//         <p className="text-sm text-[#7A6A5D] max-w-xs">
//           A confirmation is on its way to {email || "your email"}. Thank you
//           for shopping with us.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <form onSubmit={handleCheckout} noValidate>
//       <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-6">
//         Contact &amp; Shipping
//       </h2>

//       <div className="space-y-5">
//         <input
//           type="email"
//           required
//           className={FIELD_CLASSES}
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <div className="grid grid-cols-2 gap-5">
//           <input
//             type="text"
//             required
//             className={FIELD_CLASSES}
//             placeholder="First name"
//             value={address.firstName}
//             onChange={updateAddress("firstName")}
//           />
//           <input
//             type="text"
//             required
//             className={FIELD_CLASSES}
//             placeholder="Last name"
//             value={address.lastName}
//             onChange={updateAddress("lastName")}
//           />
//         </div>

//         <input
//           type="tel"
//           className={FIELD_CLASSES}
//           placeholder="Phone"
//           value={address.phone}
//           onChange={updateAddress("phone")}
//         />

//         <input
//           type="text"
//           className={FIELD_CLASSES}
//           placeholder="Company (optional)"
//           value={address.company}
//           onChange={updateAddress("company")}
//         />

//         <input
//           type="text"
//           required
//           className={FIELD_CLASSES}
//           placeholder="Address line 1"
//           value={address.addressLine1}
//           onChange={updateAddress("addressLine1")}
//         />

//         <input
//           type="text"
//           className={FIELD_CLASSES}
//           placeholder="Address line 2 (optional)"
//           value={address.addressLine2}
//           onChange={updateAddress("addressLine2")}
//         />

//         <div className="grid grid-cols-3 gap-5">
//           <input
//             type="text"
//             required
//             className={FIELD_CLASSES}
//             placeholder="City"
//             value={address.city}
//             onChange={updateAddress("city")}
//           />
//           <input
//             type="text"
//             className={FIELD_CLASSES}
//             placeholder="State"
//             value={address.state}
//             onChange={updateAddress("state")}
//           />
//           <input
//             type="text"
//             required
//             className={FIELD_CLASSES}
//             placeholder="ZIP"
//             value={address.postalCode}
//             onChange={updateAddress("postalCode")}
//           />
//         </div>

//         <input
//           type="text"
//           required
//           className={FIELD_CLASSES}
//           placeholder="Country"
//           value={address.country}
//           onChange={updateAddress("country")}
//         />
//       </div>

//       {status === "error" && (
//         <p className="text-xs text-[#A6293D] mt-4">{errorMessage}</p>
//       )}

//       <button
//         type="submit"
//         disabled={isEmpty || status === "submitting"}
//         className="w-full mt-8 bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         {status === "submitting"
//           ? "Placing Order…"
//           : isEmpty
//             ? "Your cart is empty"
//             : "Place Order"}
//       </button>
//     </form>
//   );
// }
"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { usePayments } from "@payloadcms/plugin-ecommerce/client/react";
import { useCart } from "@/component/Cartcontext";

const FIELD_CLASSES =
  "w-full bg-transparent border-b border-[#E4D9CF] py-3 text-sm text-[#241B17] placeholder:text-[#A69A8E] focus:outline-none focus:border-[#A6293D] transition-colors";

// Loaded once per page load, outside the component so it isn't recreated on
// every render. Reads the SAME publishable key the official Payload storefront
// uses (see server/server/.env.example -> NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).
// This needs to also be set in the frontend's own .env.local since it's a
// separate Next.js app from the Payload server.
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

// --- Step 2: the actual Stripe payment form, rendered inside <Elements>. ---
// Mirrors the official template's components/forms/CheckoutForm/index.tsx.
function PaymentStep({ email, address, onSuccess, onError, isBusy, setIsBusy }) {
  const stripe = useStripe();
  const elements = useElements();
  const { confirmOrder } = usePayments();

  async function handlePay(e) {
    e.preventDefault();
    if (!stripe || !elements || isBusy) return;

    setIsBusy(true);

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: {
        payment_method_data: {
          billing_details: {
            email,
            phone: address.phone,
            address: {
              line1: address.addressLine1,
              line2: address.addressLine2,
              city: address.city,
              state: address.state,
              postal_code: address.postalCode,
              country: address.country,
            },
          },
        },
      },
    });

    if (stripeError) {
      onError(stripeError.message || "Payment failed. Please try again.");
      setIsBusy(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        // This is what actually creates the Order document server-side,
        // linked to the confirmed Stripe payment/transaction.
        const result = await confirmOrder("stripe", {
          additionalData: {
            paymentIntentID: paymentIntent.id,
            customerEmail: email,
          },
        });
        onSuccess(result);
      } catch (err) {
        console.error("Order confirmation failed:", err);
        onError(
          "Payment succeeded but we couldn't confirm the order. Please contact support with your payment confirmation."
        );
        setIsBusy(false);
      }
    } else {
      onError("Payment was not completed. Please try again.");
      setIsBusy(false);
    }
  }

  return (
    <form onSubmit={handlePay} className="space-y-6">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || isBusy}
        className="w-full bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isBusy ? "Processing payment…" : "Pay now"}
      </button>
    </form>
  );
}

export default function CheckoutForm({ onOrderPlaced }) {
  const { cart, clearCart } = useCart();
  const { initiatePayment } = usePayments();

  const [email, setEmail] = useState("");
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    company: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  // details -> payment -> success
  const [step, setStep] = useState("details");
  const [clientSecret, setClientSecret] = useState(null);
  const [isInitiating, setIsInitiating] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const items = cart?.items || [];
  const isEmpty = items.length === 0;

  function updateAddress(field) {
    return (e) => setAddress((prev) => ({ ...prev, [field]: e.target.value }));
  }

  // --- Step 1: collect contact/address, then create a Stripe PaymentIntent ---
  // via the plugin's initiatePayment. This is the same call the official
  // template makes before it ever shows the card fields.
  async function handleContinueToPayment(e) {
    e.preventDefault();
    if (isEmpty || isInitiating) return;

    setIsInitiating(true);
    setErrorMessage("");

    try {
      const paymentData = await initiatePayment("stripe", {
        additionalData: {
          customerEmail: email,
          billingAddress: address,
          shippingAddress: address,
        },
      });

      if (paymentData && paymentData.clientSecret) {
        setClientSecret(paymentData.clientSecret);
        setStep("payment");
      } else {
        setErrorMessage("Could not start payment. Please try again.");
      }
    } catch (err) {
      console.error("Failed to initiate payment:", err);
      setErrorMessage(
        "Something went wrong starting payment. Please try again."
      );
    } finally {
      setIsInitiating(false);
    }
  }

  async function handlePaymentSuccess() {
    // Snapshot the cart BEFORE clearing it, so the order summary sidebar
    // still has something to render once clearCart() empties the live cart.
    const orderSnapshot = {
      items,
      subtotal: cart?.subtotal || 0,
    };

    onOrderPlaced?.(orderSnapshot);
    await clearCart();
    setStep("success");
  }

  function handlePaymentError(message) {
    setErrorMessage(message);
  }

  if (step === "success") {
    return (
      <div className="flex flex-col items-center text-center py-16 px-6 border border-[#E4D9CF] rounded-[24px] bg-white">
        <span className="w-14 h-14 rounded-full bg-[#A6293D] text-[#F5EFE9] flex items-center justify-center text-2xl mb-5">
          ✓
        </span>
        <h2 className="font-[family-name:var(--font-display)] italic text-2xl text-[#241B17] mb-2">
          Order placed
        </h2>
        <p className="text-sm text-[#7A6A5D] max-w-xs">
          A confirmation is on its way to {email || "your email"}. Thank you
          for shopping with us.
        </p>
      </div>
    );
  }

  if (step === "payment" && clientSecret) {
    return (
      <div>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-6">
          Payment
        </h2>

        {errorMessage && (
          <p className="text-xs text-[#A6293D] mb-4">{errorMessage}</p>
        )}

        <Elements
          stripe={stripePromise}
          options={{
            clientSecret,
            appearance: { theme: "stripe" },
          }}
        >
          <PaymentStep
            email={email}
            address={address}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
            isBusy={isPaying}
            setIsBusy={setIsPaying}
          />
        </Elements>

        <button
          type="button"
          onClick={() => {
            setStep("details");
            setClientSecret(null);
            setErrorMessage("");
          }}
          disabled={isPaying}
          className="mt-4 text-xs uppercase tracking-[0.2em] text-[#7A6A5D] hover:text-[#241B17] transition-colors disabled:opacity-50"
        >
          Back to details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleContinueToPayment} noValidate>
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A6293D] mb-6">
        Contact &amp; Shipping
      </h2>

      <div className="space-y-5">
        <input
          type="email"
          required
          className={FIELD_CLASSES}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-5">
          <input
            type="text"
            required
            className={FIELD_CLASSES}
            placeholder="First name"
            value={address.firstName}
            onChange={updateAddress("firstName")}
          />
          <input
            type="text"
            required
            className={FIELD_CLASSES}
            placeholder="Last name"
            value={address.lastName}
            onChange={updateAddress("lastName")}
          />
        </div>

        <input
          type="tel"
          className={FIELD_CLASSES}
          placeholder="Phone"
          value={address.phone}
          onChange={updateAddress("phone")}
        />

        <input
          type="text"
          className={FIELD_CLASSES}
          placeholder="Company (optional)"
          value={address.company}
          onChange={updateAddress("company")}
        />

        <input
          type="text"
          required
          className={FIELD_CLASSES}
          placeholder="Address line 1"
          value={address.addressLine1}
          onChange={updateAddress("addressLine1")}
        />

        <input
          type="text"
          className={FIELD_CLASSES}
          placeholder="Address line 2 (optional)"
          value={address.addressLine2}
          onChange={updateAddress("addressLine2")}
        />

        <div className="grid grid-cols-3 gap-5">
          <input
            type="text"
            required
            className={FIELD_CLASSES}
            placeholder="City"
            value={address.city}
            onChange={updateAddress("city")}
          />
          <input
            type="text"
            className={FIELD_CLASSES}
            placeholder="State"
            value={address.state}
            onChange={updateAddress("state")}
          />
          <input
            type="text"
            required
            className={FIELD_CLASSES}
            placeholder="ZIP"
            value={address.postalCode}
            onChange={updateAddress("postalCode")}
          />
        </div>

        <input
          type="text"
          required
          className={FIELD_CLASSES}
          placeholder="Country"
          value={address.country}
          onChange={updateAddress("country")}
        />
      </div>

      {errorMessage && (
        <p className="text-xs text-[#A6293D] mt-4">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={isEmpty || isInitiating}
        className="w-full mt-8 bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isInitiating
          ? "Preparing payment…"
          : isEmpty
            ? "Your cart is empty"
            : "Continue to payment"}
      </button>
    </form>
  );
}