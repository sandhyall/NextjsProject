import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";


const ContactUs = () => {
  return (
    <div className="bg-white text-gray-800">
      <section className="relative h-[300px] w-full flex items-center justify-center bg-gray-900 text-white">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/discount.png"
            alt="Contact Us Hero"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            We are here to help and answer any question you might have. We look
            forward to hearing from you!
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-600 mb-2 block">
            Reach Out
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
            Let's talk about your beauty needs
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Whether you need help tracking an order, finding the right shade, or
            have a question about our app's exclusive discounts, our team is
            always ready to assist.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-rose-50 text-rose-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Our Location</h3>
                <p className="text-gray-600 text-sm">
                  123 Beauty Lane, Suite 400, kathmandu 
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-rose-50 text-rose-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Phone Support</h3>
                <p className="text-gray-600 text-sm">+977 9848162568</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-rose-50 text-rose-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Email Address</h3>
                <p className="text-gray-600 text-sm">support@beautyapp.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-rose-50 text-rose-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Working Hours</h3>
                <p className="text-gray-600 text-sm">
                  Monday – Friday: 9:00 AM – 6:00 PM EST
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Send Us a Message
          </h3>

          <form className="space-y-4">
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="name"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Jane Doe"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-900"
                required
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-900"
                required
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="subject"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                placeholder="How can we help you?"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-900"
                required
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-900 resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 text-white font-medium px-6 py-3 rounded-lg transition-all hover:bg-gray-800 shadow-md cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
