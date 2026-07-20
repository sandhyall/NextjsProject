import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Globe, Leaf, ShoppingBag } from "lucide-react";

const AboutUs = () => {
  const values = [
    {
      title: "Quality First",
      description:
        "We curate only 100% authentic, premium skincare and makeup brands you can trust.",
      icon: <Sparkles className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "Customer Centric",
      description:
        "Your beauty journey is unique. Our team is dedicated to providing personalized support.",
      icon: <Heart className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "Inclusivity",
      description:
        "Beauty has no boundaries. We celebrate diversity across all skin tones, types, and styles.",
      icon: <Globe className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "Sustainability",
      description:
        "We are committed to reducing our footprint with eco-friendly packaging and conscious brand partnerships.",
      icon: <Leaf className="w-8 h-8 text-rose-600" />,
    },
  ];

  const teamMembers = [
    {
      name: "Sophia Vance",
      role: "Founder & CEO",
      image: "/team-1.jpg",
    },
    {
      name: "Liam Chen",
      role: "Head of Product Curation",
      image: "/team-2.jpg",
    },
    {
      name: "Aisha Patel",
      role: "Lead Beauty Advisor",
      image: "/team-3.jpg",
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      <section className="relative h-[400px] w-full flex items-center justify-center bg-gray-900 text-white">
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/about-hero.jpg"
            alt="About Us Hero"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Redefining Your Beauty Routine
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Discover the ultimate destination for authentic skincare and makeup,
            right in your pocket.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-600 mb-2 block">
            Our Story
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
            Empowering confidence through transparent and accessible beauty.
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded with a passion for clean aesthetics and powerful
            formulations, our platform bridges the gap between top-tier global
            beauty brands and everyday enthusiasts. We believe that self-care
            shouldn't be complicated.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Whether you are building your first skincare regimen or looking for
            that signature makeup shade, our app brings exclusive discounts,
            expert guidance, and seamless shopping directly to you.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-gray-900 text-white font-medium px-6 py-3 rounded-lg transition-all hover:bg-gray-800 shadow-md"
          >
            <ShoppingBag className="w-5 h-5" />
            Explore Collections
          </Link>
        </div>
        <div className="relative h-[350px] md:h-[450px] w-full rounded-2xl overflow-hidden shadow-xl bg-gray-100">
          <Image
            src="/image5.png"
            alt="Our Story Illustration"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-rose-600 mb-2 block">
              What Drives Us
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md"
              >
                <div className="mb-4 inline-block p-3 rounded-lg bg-rose-50">
                  {val.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {val.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-600 mb-2 block">
            The Experts Behind the App
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Meet Our Leadership Team
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="relative h-80 w-full rounded-xl overflow-hidden mb-4 shadow-md bg-gray-200">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
