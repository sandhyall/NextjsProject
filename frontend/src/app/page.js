import Discount from "@/component/Discount";
import Hero from "@/component/Hero";
import NewArrival from "@/component/NewArrival";
import ProductCard from "@/component/ProductCard";
import React from "react";

const page = () => {
  return(
  <>
    <Hero/>
    <ProductCard/>
    <Discount/>
    <NewArrival/>

  </>
  )
};

export default page;
