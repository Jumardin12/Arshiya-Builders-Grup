"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Layanan", href: "/layanan" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Tentang Kami", href: "/tentang" },
  { name: "Kontak", href: "/kontak" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-4 bg-background/90 backdrop-blur-xl border-b border-primary/10 shadow-sm"
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-semibold tracking-wide transition-all duration-300 hover:text-primary relative group",
                pathname === item.href
                  ? "text-primary"
                  : scrolled ? "text-foreground/80" : "text-foreground"
              )}
            >
              {item.name}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                pathname === item.href && "w-full"
              )} />
            </Link>
          ))}
          
          <div className="flex items-center gap-4 ml-4">
            <Link href="/auth">
              <Button variant="ghost" className="font-semibold">
                Masuk
              </Button>
            </Link>
            <Button asChild className="rounded-xl px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-95">
              <Link href="/kontak">
                Konsultasi Sekarang
              </Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "fixed inset-0 top-[72px] bg-background z-40 md:hidden transition-transform duration-300 flex flex-col p-8 gap-6",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className={cn(
              "text-2xl font-semibold",
              pathname === item.href ? "text-primary" : "text-foreground"
            )}
          >
            {item.name}
          </Link>
        ))}
        <Button asChild className="mt-4 py-6 text-lg">
          <a href="https://wa.me/6282321987910">Hubungi Kami</a>
        </Button>
      </div>
    </header>
  );
}
