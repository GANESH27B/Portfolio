"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      const sections = navLinks.map(link => document.querySelector(link.href));
      let currentSection = '#home';
      
      sections.forEach(section => {
        if (section && window.scrollY >= (section as HTMLElement).offsetTop - 100) {
          currentSection = `#${section.id}`;
        }
      });

      setActiveLink(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavLink = ({ href, label }: { href: string; label:string }) => (
    <Link
      href={href}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
        activeLink === href ? "bg-primary text-primary-foreground hover:text-primary-foreground" : "text-foreground/80"
      )}
      onClick={() => {
        setMobileMenuOpen(false)
        setActiveLink(href)
      }}
    >
      {label}
    </Link>
  );

  return (
    <>
    <div className="h-2 w-full bg-blue-600" />
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/40 bg-background/80 backdrop-blur-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#home" className="flex items-center gap-2" onClick={() => setActiveLink('#home')}>
          <span className="font-headline text-2xl font-bold">GANESH.</span>
        </Link>
        <nav className="hidden items-center space-x-2 rounded-full border bg-card p-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="flex items-center gap-2">
            <Button asChild className="hidden md:flex rounded-full">
                <Link href="#contact">Let's Talk</Link>
            </Button>
            <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right">
                <div className="flex flex-col space-y-6 pt-10">
                    <Link
                    href="#home"
                    className="flex items-center gap-2 pb-4 border-b"
                    onClick={() => setMobileMenuOpen(false)}
                    >
                    <span className="font-headline text-lg font-bold">GANESH.</span>
                    </Link>
                    {navLinks.map((link) => (
                    <NavLink key={link.href} {...link} />
                    ))}
                    <Button asChild className="rounded-full">
                        <Link href="#contact">Let's Talk</Link>
                    </Button>
                </div>
                </SheetContent>
            </Sheet>
            </div>
        </div>
      </div>
    </header>
    </>
  );
}
