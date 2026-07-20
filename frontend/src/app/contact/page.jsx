import ContactUs from "@/component/Contactus";
import React from "react";

export const metadata = {
  title: "Contact Us | Get in Touch",
  description:
    "Have questions about our skincare and makeup products? Reach out to our support team and we will get back to you shortly.",
};

const page = () => {
  return (
    <div>
      <ContactUs />
    </div>
  );
};

export default page;
