import "./globals.css";
import Navbar from "../component/Navbar.jsx";
import Footer from "../component/Footer.jsx";
import Hero from "@/component/Hero";
import ProductCard from "@/component/ProductCard";
import Discount from "@/component/Discount";
import NewArrival from "@/component/NewArrival";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {/* <Hero/>
        <ProductCard/>
        <Discount/>
        <NewArrival/> */}
        

        {children}
        <Footer/>
      </body>
    </html>
  );
}
