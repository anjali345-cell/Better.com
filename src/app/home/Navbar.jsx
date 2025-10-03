import React from 'react'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
const Navbar = () => {
    return (
        <div>
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>
                            <NavigationMenuLink href="/">Home</NavigationMenuLink>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <NavigationMenuLink href="/about">About</NavigationMenuLink>
                            <NavigationMenuLink href="/services">Services</NavigationMenuLink>
                            <NavigationMenuLink href="/contact">Contact</NavigationMenuLink>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}

export default Navbar
