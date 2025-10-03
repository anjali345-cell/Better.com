"use client";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      label: "Buy",
      href: "/buy",
      desc: "Start your home buying journey with us",
    },
    {
      label: "Refinance",
      href: "/refinance",
      desc: "Lower your monthly mortgage payments",
    },
    {
      label: "HELOC",
      href: "/heloc",
      desc: "Access your home equity easily",
    },
    {
      label: "Rates",
      href: "/rates",
      desc: "Check the latest mortgage rates",
    },
    {
      label: "Better+",
      href: "/better+",
      desc: "Explore exclusive benefits with Better+",
    },
  ];

  return (
    <nav className="w-full bg-white font-family-BetterSans m-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img
              src="https://media.better.com/brand-update-2021/partner-logos/better-logo.svg"
              alt="Better Logo"
              className="h-8 w-auto"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-start space-x-8">
            {menuItems.map((item) => (
              <HoverCard key={item.label}>
                <HoverCardTrigger asChild>
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-green-600 font-medium transition"
                  >
                    {item.label}
                  </a>
                </HoverCardTrigger>
                <HoverCardContent
                  side="bottom"
                  align="center"
                  className="bg-black text-white text-sm rounded-md px-3 py-2 shadow-md w-48"
                >
                  {item.desc}
                </HoverCardContent>
              </HoverCard>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Call Icon */}
            <HoverCard>
              <HoverCardTrigger asChild>
                <button className="flex items-center justify-center p-3 h-10 w-10 border border-gray-400 rounded-full hover:bg-gray-200 transition">
                  <Phone className="h-5 w-5 p-0" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent>
                Call us anytime at 415-523-8837
              </HoverCardContent>
            </HoverCard>

            {/* Sign In */}
            <a
              href="#"
              className="flex items-center justify-center text-gray-700 h-9 w-18 border border-gray-100 rounded-3xl hover:bg-gray-100 font-medium transition"
            >
              Sign In
            </a>

            {/* Get Started */}
            <a
              href="#"
              className="flex items-center justify-center text-white h-12 px-6 bg-[#026238] border border-[#004733] rounded-full hover:bg-[#004733] font-bold transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-green-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition"
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Call + Sign In */}
            <div className="flex items-center gap-4 px-3 py-2 border-t mt-2">
              <button className="flex items-center justify-center h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition">
                <Phone className="h-5 w-5" />
              </button>
              <a
                href="#"
                className="text-gray-700 hover:text-green-600 font-medium transition"
              >
                Sign In
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
