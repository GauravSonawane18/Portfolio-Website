"use client";

import Link from "next/link";
import { handleSectionNavClick } from "@/lib/scrollToSection";

const links = [
    {
        name: "Home",
        path: "/#home",
    },
    {
        name: "Skills",
        path: "/#skills",
    },
    {
        name: "Projects",
        path: "/#projects",
    },
    {
        name: "About",
        path: "/#about",
    },
    {
        name: "Contact",
        path: "/#contact",
    },
]

const Nav = () => {
    // const pathname = usePathname();
    return (
        <nav className="flex gap-2">
            {links.map((link, index) => {
                return (
                    <Link 
                        href={link.path} 
                        key={index} 
                        onClick={(e) => handleSectionNavClick(e, link.path)}
                        className="capitalize font-medium px-3.5 py-1.5 rounded-full text-white/85 hover:text-accent hover:bg-white/[0.06] hover:shadow-[inset_0_2px_8px_rgba(255,255,255,0.10),0_4px_10px_rgba(0,0,0,0.12)] transition-all duration-200"
                    >
                        {link.name}
                    </Link>
                );
            })}
        </nav>
    );
}

export default Nav
