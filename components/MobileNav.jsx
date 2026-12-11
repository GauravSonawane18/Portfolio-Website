"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import Image from "next/image";
import { scrollToSectionById } from "@/lib/scrollToSection";

const links = [
  { name: "home", path: "/#home" },
  { name: "skills", path: "/#skills" },
  { name: "projects", path: "/#projects" },
  { name: "about", path: "/#about" },
  { name: "contact", path: "/#contact" },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (e, path) => {
    const hashIndex = path.indexOf("#");
    const targetId = hashIndex !== -1 ? path.slice(hashIndex + 1) : "home";
    const isHomePage =
      typeof window !== "undefined" && window.location.pathname === "/";

    if (isHomePage) {
      e.preventDefault();
    }

    setOpen(false);

    if (isHomePage) {
      // Wait for the Radix Sheet close transition to release body scroll-lock.
      setTimeout(() => scrollToSectionById(targetId), 200);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="flex justify-center items-center text-3xl"
        aria-label="Toggle menu"
      >
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>

      <SheetContent className="flex flex-col justify-between">
        {/* logo */}
        <div className="mt-32 mb-28 flex justify-center text-center text-2xl">
          <Link href="/#home" onClick={(e) => handleLinkClick(e, "/#home")}>
            <Image
              src="/assets/gs-logo.png"
              alt="Gaurav Logo"
              width={40}
              height={40}
              className="rounded-lg object-contain mx-12 py-4 md:w-[50px] md:h-[50px]"
            />
            <h1 className="text-4xl font-semibold">
              Gaurav<span className="text-accent">.</span>
            </h1>
          </Link>
        </div>

        {/* nav */}
        <nav className="flex flex-col justify-center items-center pb-16 gap-8">
          {links.map((link, index) => (
            <Link
              href={link.path}
              key={index}
              onClick={(e) => handleLinkClick(e, link.path)}
              className={`text-xl capitalize hover:text-accent transition-all`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
