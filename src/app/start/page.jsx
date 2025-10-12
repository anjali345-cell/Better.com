import React from "react";
import Link from "next/link";
import { Phone, Percent, CircleDollarSign, Smartphone } from "lucide-react";
import { RiHomeHeartFill, RiRefundFill, RiMoneyDollarCircleFill } from "react-icons/ri";
import AboutUsFooter from "@/components/Footer";

const options = [
  { icon: RiHomeHeartFill, text: "Buying a home" },
  { icon: RiRefundFill, text: "Refinancing my mortgage" },
  { icon: RiMoneyDollarCircleFill, text: "Get cash from my home" },
];

const unlockItems = [
  { icon: Percent, text: "Custom mortgage rates" },
  { icon: CircleDollarSign, text: "Exclusive offers" },
  { icon: Smartphone, text: "A personalized dashboard" },
];

export default function StartPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-6 bg-gray-50">
      {/* Header */}
      <header className="w-full sticky top-0 bg-white z-50 mb-8 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-6 px-4">
          {/* Logo */}
          <a href="/">
            <img
              src="https://media.better.com/better-com/1660240096238/better-mortgage-logo.svg"
              alt="Company Logo"
              width={120}
              height={40}
            />
          </a>

          {/* Nav + Phone */}
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6 text-gray-700 text-sm font-medium">
              <Link href="/home" className="hover:text-emerald-800 transition">Home</Link>
              <Link href="/mortgage-calculator" className="hover:text-emerald-800 transition">Calculator</Link>
              <Link href="/about-us" className="hover:text-emerald-800 transition">About Us</Link>
            </nav>

            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-emerald-200 text-emerald-950 hover:bg-emerald-400 transition cursor-pointer">
              <Phone className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Separator with Betsy Icon */}
        <div className="relative flex justify-center">
          <hr className="w-full border-gray-300" />
          <span className="absolute -top-6 bg-gray-50 p-2 rounded-full">
            <img
              src="https://media.better.com/components/preapproval/industry-parity-v2/betsy.svg"
              alt="Betsy"
              className="h-12 w-12"
            />
          </span>
        </div>
      </header>

      {/* Content */}
      <section className="text-center w-full max-w-lg mt-16">
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          Hi, I'm Betsy! <br /> What can I help you with?
        </h1>

        {/* Option Cards */}
        <div className="flex flex-col gap-5">
          {options.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="border-2 flex items-center gap-3 hover:border-4 hover:border-green-700 ease-in duration-200 p-5 rounded-lg cursor-pointer"
            >
              <Icon size={36} color="green" />
              <p>{text}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="my-16 flex flex-col md:flex-row gap-6 justify-center">
          <div>
            <p className="text-3xl font-semibold">$100B</p>
            <p>home loans funded entirely online</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">400K</p>
            <p>Customers who chose a Better Mortgage</p>
          </div>
        </div>

        {/* Highlight Box */}
        <div className="bg-green-50 py-6 px-4 rounded-sm max-w-2xl">
          <p className="text-center mb-4">After a few questions, you'll unlock:</p>
          <div className="flex flex-col gap-4">
            {unlockItems.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon color="#09774d" strokeWidth={2.5} className="h-5 w-5" />
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <AboutUsFooter />
    </main>
  );
}
