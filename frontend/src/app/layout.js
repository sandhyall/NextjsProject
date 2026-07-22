// import "./globals.css";
// import Navbar from "../component/Navbar.jsx";
// import Footer from "../component/Footer.jsx";
// import Hero from "@/component/Hero";
// import ProductCard from "@/component/ProductCard";
// import Discount from "@/component/Discount";
// import NewArrival from "@/component/NewArrival";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <Navbar />
       
        

//         {children}
//         <Footer/>
//       </body>
//     </html>
//   // );
// }
// import "./globals.css";
// import Navbar from "../component/Navbar.jsx";
// import Footer from "../component/Footer.jsx";

// import { CartProvider } from "@/component/Cartcontext";
// import CartDrawer from "@/component/CartDrawser";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <CartProvider>
//           <Navbar />

//           {children}
//           <Footer />

//           <CartDrawer />
//         </CartProvider>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import Navbar from "../component/Navbar.jsx";
import Footer from "../component/Footer.jsx";
import { CartProvider } from "@/component/Cartcontext";
import CartDrawer from "@/component/CartDrawser";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} font-[family-name:var(--font-body)]`}
      >
        <CartProvider>
          <Navbar />

          {children}
          <Footer />

          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}