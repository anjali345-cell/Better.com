"use client"
import React, { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full bg-transparent z-50 sticky top-0 shadow-none">
            <div className="flex justify-between px-6 py-4 bg-[#ffffff]">
                {/* Left Section - Menus */}

                <div className="flex flex-start gap-8">
                    {/* Logo */}
                    <a href="/" className="flex-start">
                        <img
                            src="https://media.better.com/brand-update-2021/partner-logos/better-logo.svg"
                            alt="Better Logo"
                            className="h-8 w-auto"
                        />
                    </a>
                    {/* Buy */}
                    <NavigationMenu className={"bg-transparent"}>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={"text-white"}>Buy</NavigationMenuTrigger>
                                <NavigationMenuContent className="bg-transparent text-black p-4 rounded-md shadow-md">
                                    <NavigationMenuLink href="/about">Apply now</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Purchase rates</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">Affordability calculator</NavigationMenuLink>
                                    <NavigationMenuLink href="/about">Mortgage calculator</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Find an agent</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">VA loans</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">Learning center</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* Refinance */}
                    <NavigationMenu className={"bg-transparent"}>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={"text-white"}>Refinance</NavigationMenuTrigger>
                                <NavigationMenuContent className="bg-transparent text-black p-4 rounded-full shadow-md">
                                    <NavigationMenuLink href="/about">Apply now</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Refinance rate</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">Cash-out refinance calculator</NavigationMenuLink>
                                    <NavigationMenuLink href="/about">Mortgage calculator</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Learning Center</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* HELOC */}
                    <NavigationMenu className={"bg-transparent"}>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={"text-white"}>HELOC</NavigationMenuTrigger>
                                <NavigationMenuContent className="bg-transparent text-black p-4 rounded-md shadow-md">
                                    <NavigationMenuLink href="/about">Apply now</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Calculate your cash</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">HELOC vs Cash-out refinance</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Learning Center</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* Rates */}
                    <NavigationMenu className={"bg-transparent"}>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={"text-white"}>Rates</NavigationMenuTrigger>
                                <NavigationMenuContent className="bg-transparent text-black p-4 rounded-md shadow-md">
                                    <NavigationMenuLink href="/about">Purchase Mortgage rate</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Refinance rate</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">Refinance cash-out rate</NavigationMenuLink>
                                    <NavigationMenuLink href="/about">HELOC rates</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Purchase VA rates</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* Better+ */}
                    <NavigationMenu className={"bg-transparent"}>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={"text-white"}>Better+</NavigationMenuTrigger>
                                <NavigationMenuContent className="bg-transparent text-black p-4 rounded-md shadow-md">
                                    <NavigationMenuLink href="/about">Get insurance</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Title and Closing</NavigationMenuLink>
                                    <NavigationMenuLink href="/contact">Better Attorney Match</NavigationMenuLink>
                                    <NavigationMenuLink href="/services">Better Agent Match</NavigationMenuLink>
                                    <NavigationMenuLink href="/about">Learning Center</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Right Section */}
                <div className="hidden md:flex items-center gap-6">
                    {/* Call Icon */}
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <button className="flex items-center justify-center p-3 h-10 w-10 text-white border border-gray-400 rounded-full hover:bg-gray-200 hover:fill-emerald-950 transition">
                                <Phone className="h-6 w-6 text-white" />
                            </button>
                        </HoverCardTrigger>
                        <HoverCardContent>
                            Call us anytime at 415-523-8837
                        </HoverCardContent>
                    </HoverCard>

                    {/* Sign In */}
                    <a
                        href="#"
                        className="flex items-center justify-center h-9 px-4 border border-gray-200 rounded-3xl hover:bg-gray-100 font-medium transition"
                    >
                        Sign In
                    </a>

                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white hover:text-green-400"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Optional: Mobile Menu (if you want dropdowns visible on small screens) */}
            {isOpen && (
                <div className="md:hidden bg-white text-black p-4">
                    <a href="#" className="block py-2">Buy</a>
                    <a href="#" className="block py-2">Refinance</a>
                    <a href="#" className="block py-2">HELOC</a>
                    <a href="#" className="block py-2">Rates</a>
                    <a href="#" className="block py-2">Better+</a>
                    <a href="#" className="block py-2 font-semibold text-green-700">Get Started</a>
                </div>
            )}
        </nav>
    );
}
