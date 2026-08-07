"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="fixed w-full top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-20 h-20 transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Nextwisdom Tech Logo"
                width={100}
                height={100}
                className="object-contain h-20 w-20 rounded-lg filter drop-shadow-[0_0_8px_rgba(0,191,255,0.3)]"
              />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white tracking-wide">
                Nextwisdom <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Tech</span>
              </h1>
              <p className="text-[10px] text-gray-400 tracking-wider uppercase font-semibold">
                Smart Solutions, Smarter Tomorrow
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-300 relative py-2 ${isActive ? "text-cyan-400" : "text-gray-300 hover:text-white"
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${isActive ? "w-full" : "w-0 hover:w-full"
                      }`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="btn-primary text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300 block"
            >
              <span>Get Started</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/5 transition-colors text-white"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
                  }`}
              ></span>
              <span
                className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
              ></span>
              <span
                className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
                  }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
            } overflow-hidden`}
        >
          <nav className="py-4 space-y-2 border-t border-white/5 bg-slate-950/80 backdrop-blur-lg px-2 rounded-b-2xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${isActive
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="px-4 pt-4 pb-2">
              <Link
                href="/contact"
                className="btn-primary block w-full text-center py-2.5 rounded-full font-semibold text-sm shadow-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>Get Started</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

