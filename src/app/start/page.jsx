import React from "react";
import { Phone, Percent, CircleDollarSign, Smartphone } from "lucide-react";
import AboutUsFooter from "@/components/Footer";
import { RiHomeHeartFill, RiRefundFill, RiMoneyDollarCircleFill } from "react-icons/ri";

export default function StartPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center px-4 py-6 bg-gray-50">
      {/* Header */}
      <header className="w-full h-10 z-50 top-0 bg-white mb-8 sticky">
        <div className="max-w-6xl mx-auto flex items-center justify-between sticky top-0 py-9 bg-white">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img
              src="https://media.better.com/better-com/1660240096238/better-mortgage-logo.svg"
              alt="Company Logo"
              width={120}
              height={40}
              style={{ display: "block" }}
            />
          </a>
          {/* Contact Button */}
          <div className="flex items-center justify-center h-10 w-10 rounded-full bg-emerald-200 text-emerald-950 hover:bg-emerald-400 hover:text-emerald-950 transition cursor-pointer">
            <Phone className="h-5 w-5" />
          </div>
        </div>
        {/* Separator with Betsy Icon */}
        <div className="relative w-full flex items-center justify-center">
          <hr className="flex-grow border-gray-300" />
          <span
            style={{
              position: "absolute",
              top: -24,
              background: "#f9fafb",
              padding: "0.5rem",
              borderRadius: "9999px"
            }}
          >
            <img
              src="https://media.better.com/components/preapproval/industry-parity-v2/betsy.svg"
              alt="Logo"
              className="h-12 w-12"
            />
          </span>
        </div>

      </header>


      {/* Content */}
      <div className="mt-16 text-center my-4 w-full max-w-lg">
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          Hi, I'm Betsy!
          <br />
          What can I help you with?
        </h1>

        {/* Option Cards */}
        <div className="flex flex-col gap-5">
          {/* Buying a home */}
          <div className="border-2 flex items-center gap-3 hover:border-4 hover:border-green-700 ease-in duration-200 p-5 rounded-lg cursor-pointer text-left">
            <RiHomeHeartFill size={36} color="green" className="my-icon" />
            <p>Buying a home</p>
          </div>
          {/* Refinancing my mortgage */}
          <div className="border-2 flex items-center gap-3 hover:border-4 hover:border-green-700 ease-in duration-200 p-5 rounded-lg cursor-pointer text-left">
            <RiRefundFill size={36} color="green" className="my-icon" />
            <p>Refinancing my mortgage</p>
          </div>
          {/* Get cash from my home */}
          <div className="border-2 flex items-center gap-3 hover:border-4 hover:border-green-700 ease-in duration-200 p-5 rounded-lg cursor-pointer text-left">
            <RiMoneyDollarCircleFill size={36} color="green" className="my-icon" />
            <p>Get cash from my home</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="my-4 w-full max-w-lg flex flex-col md:flex-row gap-6 mt-16 mb-8 justify-center">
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
        <div className="mb-4 bg-green-50 py-4 justify-start gap-4 rounded-sm max-w-2xl ">
          <p className="mb-4 py-3 text-center">After a few questions, you'll unlock:</p>
          <div className="flex flex-col justify-start text-start gap-4">
            {/* Custom mortgage rates */}
            <div className="flex justify-start space-x-2 text-start ml-30">
              <Percent color="#09774d" strokeWidth={2.5} className="h-5 w-5 border-2 border-green-900 bg-emerald-100 p-0.5 text-start rounded-full" />
              <p>Custom mortgage rates</p>
            </div>
            {/* Exclusive offers */}
            <div className="flex justify-start space-x-2 text-start ml-30">
              <CircleDollarSign color="#09774d" strokeWidth={2.5} className="h-5 w-5 text-start justify-start " />
              <p>Exclusive offers</p>
            </div>
            {/* Personalized dashboard */}
            <div className="flex justify-start space-x-2 text-start ml-30">
              <Smartphone color="#09774d" strokeWidth={2.5} className="h-5 w-5 text-start justify-start" />
              <p>A personalized dashboard</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <AboutUsFooter />
    </main>
  );
}
