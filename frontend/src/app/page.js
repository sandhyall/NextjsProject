import Discount from "@/component/Discount";
import Hero from "@/component/Hero";
import NewArrival from "@/component/NewArrival";
import ProductGrid from "@/component/ProductCard";

import React from "react";

const page = () => {
  return(
  <>
    <Hero/>
   <ProductGrid/>
    <Discount/>
    <NewArrival/>

  </>
  )
};

export default page;
