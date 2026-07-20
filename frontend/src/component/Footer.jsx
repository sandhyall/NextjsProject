import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleFadingPlus, ArrowRight } from "lucide-react";
import { CiInstagram, CiLinkedin } from "react-icons/ci";

const footerLinks = {
  shop: [
    { name: "Powder", href: "/powder" },
    { name: "Cream", href: "/cream" },
    { name: "Liquid", href: "/liquid" },
    { name: "Highlighter", href: "/highlighter" },
    { name: "Lipstick", href: "/lipstick" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Sustainability", href: "/sustainability" },
  ],
  support: [
    { name: "Contact Us", href: "/contact" },
    { name: "Shipping & Returns", href: "/shipping" },
    { name: "FAQ", href: "/faq" },
    { name: "Privacy Policy", href: "/privacy" },
  ],
};

const Footer = () => {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-300 border-t border-neutral-800">
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold tracking-wide">
              Join the Glow Community
            </h3>
            <p className="text-neutral-400 text-sm mt-1">
              Get 15% off your first order and stay updated on exclusive drops.
            </p>
          </div>

          <div className="flex items-center w-full md:w-auto max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 text-sm rounded-none px-4 py-3 focus:outline-none focus:border-white w-full transition-colors"
            />
            <div className="bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors shrink-0 flex items-center gap-2 cursor-pointer select-none">
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/logo.png"
                alt="Brand Logo"
                width={140}
                height={40}
                priority
                className="h-8 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-neutral-400 text-sm max-w-sm leading-relaxed">
              Your E-commerce Website Solution. Crafting premium beauty
              essentials designed to elevate your everyday routine.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-white hover:text-neutral-900 transition-colors"
              >
                <CiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-white hover:text-neutral-900 transition-colors"
              >
                <CiLinkedin className="w-5 h-5" />
              </a>
              <div
                title="System Status: Operational"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-white hover:text-neutral-900 transition-colors cursor-pointer"
              >
                <CircleFadingPlus className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-bold mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-bold mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-bold mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Brand Name. All rights reserved.</p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-neutral-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-neutral-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
