// "use client";

// import {useState} from "react";
// import {useCart} from "@payloadcms/plugin-ecommerce/client/react";


// export default function Checkout(){

// const {cart}=useCart();

// const [email,setEmail]=useState("");
// const [address,setAddress]=useState({
//  name:"",
//  city:"",
//  phone:""
// });


// async function handleCheckout(){

// const data={

//  customerEmail:email,

//  billingAddress:address,

//  shippingAddress:address,

//  items:cart?.items,

//  total:cart?.subtotal

// };


// console.log(data);




// await fetch("/api/orders",{

// method:"POST",

// headers:{
// "Content-Type":"application/json"
// },

// body:JSON.stringify(data)

// });


// alert("Order Created");


// }


// return (

// <div className="grid md:grid-cols-2 gap-10">


// <div>

// <h2 className="text-2xl">
// Customer Information
// </h2>


// <input
// className="border p-3 w-full"
// placeholder="Email"
// onChange={(e)=>setEmail(e.target.value)}
// />


// <input
// className="border p-3 w-full mt-4"
// placeholder="Name"
// onChange={(e)=>
// setAddress({
// ...address,
// name:e.target.value
// })
// }
// />


// <input
// className="border p-3 w-full mt-4"
// placeholder="City"
// onChange={(e)=>
// setAddress({
// ...address,
// city:e.target.value
// })
// }
// />


// <button
// onClick={handleCheckout}
// className="bg-black text-white p-3 mt-5"
// >
// Place Order
// </button>


// </div>



// <div>

// <h2 className="text-2xl">
// Your Cart
// </h2>


// {
// cart?.items?.map((item,index)=>(

// <div key={index}>
// {typeof item.product==="object" &&
// item.product.title}

// x {item.quantity}

// </div>

// ))
// }


// </div>


// </div>

// )

// }

// "use client";

// import {useState} from "react";
// import {useCart} from "@payloadcms/plugin-ecommerce/client/react";


// export default function Checkout(){

// const {cart}=useCart();

// const [email,setEmail]=useState("");
// const [address,setAddress]=useState({
//  name:"",
//  city:"",
//  phone:""
// });


// async function handleCheckout(){

// const data={

//  customerEmail:email,

//  billingAddress:address,

//  shippingAddress:address,

//  items:cart?.items,

//  total:cart?.subtotal

// };


// console.log(data);




// await fetch("/api/orders",{

// method:"POST",

// headers:{
// "Content-Type":"application/json"
// },

// body:JSON.stringify(data)

// });


// alert("Order Created");


// }


// return (

// <div className="grid md:grid-cols-2 gap-10">


// <div>

// <h2 className="text-2xl">
// Customer Information
// </h2>


// <input
// className="border p-3 w-full"
// placeholder="Email"
// onChange={(e)=>setEmail(e.target.value)}
// />


// <input
// className="border p-3 w-full mt-4"
// placeholder="Name"
// onChange={(e)=>
// setAddress({
// ...address,
// name:e.target.value
// })
// }
// />


// <input
// className="border p-3 w-full mt-4"
// placeholder="City"
// onChange={(e)=>
// setAddress({
// ...address,
// city:e.target.value
// })
// }
// />


// <button
// onClick={handleCheckout}
// className="bg-black text-white p-3 mt-5"
// >
// Place Order
// </button>


// </div>



// <div>

// <h2 className="text-2xl">
// Your Cart
// </h2>


// {
// cart?.items?.map((item,index)=>(

// <div key={index}>
// {typeof item.product==="object" &&
// item.product.title}

// x {item.quantity}

// </div>

// ))
// }


// </div>


// </div>

// )

// }

// "use client";

// import { useState } from "react";
// import { useCart } from "@/component/Cartcontext";

// const FIELD_CLASSES =
//   "w-full bg-transparent border-b border-[#E4D9CF] py-3 text-sm text-[#241B17] placeholder:text-[#A69A8E] focus:outline-none focus:border-[#A6293D] transition-colors";

// export default function CheckoutForm() {
//   const { cart, clearCart } = useCart();

//   const [email, setEmail] = useState("");
//   const [address, setAddress] = useState({
//     name: "",
//     phone: "",
//     street: "",
//     city: "",
//     state: "",
//     postalCode: "",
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

//     const data = {
//       customerEmail: email,
//       billingAddress: address,
//       shippingAddress: address,
//       items: orderItems,
//       total: cart?.subtotal,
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
//             placeholder="Full name"
//             value={address.name}
//             onChange={updateAddress("name")}
//           />
//           <input
//             type="tel"
//             className={FIELD_CLASSES}
//             placeholder="Phone"
//             value={address.phone}
//             onChange={updateAddress("phone")}
//           />
//         </div>

//         <input
//           type="text"
//           required
//           className={FIELD_CLASSES}
//           placeholder="Street address"
//           value={address.street}
//           onChange={updateAddress("street")}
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
import { useCart } from "@/component/Cartcontext";

const FIELD_CLASSES =
  "w-full bg-transparent border-b border-[#E4D9CF] py-3 text-sm text-[#241B17] placeholder:text-[#A69A8E] focus:outline-none focus:border-[#A6293D] transition-colors";

export default function CheckoutForm({ onOrderPlaced }) {
  const { cart, clearCart } = useCart();

  const [email, setEmail] = useState("");
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const items = cart?.items || [];
  const isEmpty = items.length === 0;

  function updateAddress(field) {
    return (e) => setAddress((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleCheckout(e) {
    e.preventDefault();
    if (isEmpty || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    const orderItems = items.map((item) => ({
      product: typeof item.product === "object" ? item.product.id : item.product,
      quantity: item.quantity,
    }));

    const data = {
      customerEmail: email,
      billingAddress: address,
      shippingAddress: address,
      items: orderItems,
      total: cart?.subtotal,
    };

    // Snapshot the cart contents BEFORE we clear it, so the order summary
    // still has something to render once the cart is emptied.
    const orderSnapshot = {
      items,
      subtotal: cart?.subtotal || 0,
    };

    try {
      const res = await fetch("http://localhost:3001/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error(`Order request failed with status ${res.status}`);
      }

      // Report the snapshot up to the parent before clearing the live cart.
      onOrderPlaced?.(orderSnapshot);

      await clearCart();
      setStatus("success");
    } catch (err) {
      console.error("Checkout failed:", err);
      setErrorMessage("Something went wrong placing your order. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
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

  return (
    <form onSubmit={handleCheckout} noValidate>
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
            placeholder="Full name"
            value={address.name}
            onChange={updateAddress("name")}
          />
          <input
            type="tel"
            className={FIELD_CLASSES}
            placeholder="Phone"
            value={address.phone}
            onChange={updateAddress("phone")}
          />
        </div>

        <input
          type="text"
          required
          className={FIELD_CLASSES}
          placeholder="Street address"
          value={address.street}
          onChange={updateAddress("street")}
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
      </div>

      {status === "error" && (
        <p className="text-xs text-[#A6293D] mt-4">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={isEmpty || status === "submitting"}
        className="w-full mt-8 bg-[#A6293D] text-[#F5EFE9] text-xs font-semibold uppercase tracking-[0.2em] rounded-full py-4 hover:bg-[#241B17] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "submitting"
          ? "Placing Order…"
          : isEmpty
            ? "Your cart is empty"
            : "Place Order"}
      </button>
    </form>
  );
}