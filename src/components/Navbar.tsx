"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <svg width="38" height="38" viewBox="0 0 48 48" fill="none" className="flex-shrink-0">
              {/* Molar body - wide crown, two roots matching reference */}
              <path d="M24,2 C20,2 18,5 14,5 C8,5 3,12 4,22 C4.5,27 7,31 9,36 C10,39 11.5,42 13,44 C14.5,46 17,45 17,42 C17,38 18,35 21,33 C23,32 25,32 27,33 C30,35 31,38 31,42 C31,45 33.5,46 35,44 C36.5,42 38,39 39,36 C41,31 43.5,27 44,22 C45,12 40,5 34,5 C30,5 28,2 24,2Z" fill="#0D9488"/>
              {/* Crown notch detail */}
              <path d="M29,5.5 C30.5,7.5 33,8 34,6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.5"/>
              {/* Eyes - ovals like reference, right slightly larger */}
              <ellipse cx="18" cy="18" rx="2.3" ry="3" fill="#1E293B"/>
              <ellipse cx="30" cy="18" rx="2.6" ry="3" fill="#1E293B"/>
              {/* Smile */}
              <path d="M18,25 C21,29 27,29 30,25" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
            </svg>
            <span className="text-[1.7rem] font-extrabold font-brand text-dark" style={{ WebkitTextStroke: '0.5px' }}>
              Smiles <span className="text-teal-600">By Oshika</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-teal-600"
                    : "text-gray-600 hover:text-teal-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-500 transition-colors duration-200"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span
                className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    pathname === link.href
                      ? "bg-teal-50 text-teal-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mx-4 mt-2 bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold text-center hover:bg-teal-500"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
