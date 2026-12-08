'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/why', label: 'About BrainScan' },
  { href: '/application', label: 'Applications' },
  { href: '/partners', label: 'Partners' },
  { href: '/people', label: 'People' },
  { href: '/publications', label: 'Publications' },
  { href: '/resources', label: 'Resources' },
];

const CONTACT_HREF = 'mailto:raghav@cs.unc.edu?subject=BrainScan%20Inquiry';

function isCurrent(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu after navigating
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the mobile menu and returns focus to the toggle button
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group rounded-lg">
          <div className="flex items-center gap-2.5">
            <div aria-hidden="true" className="w-10 h-10 rounded-full bg-unc-dark flex items-center justify-center overflow-hidden">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                <circle cx="20" cy="20" r="20" fill="#13294B" />
                <text x="20" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="white" fontFamily="sans-serif">Logo</text>
              </svg>
            </div>
            <div aria-hidden="true" className="w-px h-8 bg-gray-200"></div>
            <span className="font-bold text-xl leading-none text-gray-900 tracking-tight group-hover:text-unc-dark transition-colors">
              BrainScan<span className="sr-only">, home</span>
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} current={isCurrent(pathname, link.href)}>
              {link.label}
            </NavLink>
          ))}
          <a
            href={CONTACT_HREF}
            className="text-sm font-semibold text-white bg-unc-ink hover:bg-unc-dark px-4 py-2 rounded-lg transition-colors"
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          ref={toggleRef}
          type="button"
          className="md:hidden p-2 -mr-2 rounded-lg text-gray-700 hover:bg-gray-100"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!mobileOpen}
        className="md:hidden border-t border-gray-100 bg-white"
      >
        <ul className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => {
            const current = isCurrent(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`block text-base font-medium py-2.5 rounded-lg transition-colors hover:text-gray-900 ${
                    current ? 'text-unc-dark underline underline-offset-4' : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-2">
            <a
              href={CONTACT_HREF}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-semibold text-white bg-unc-ink hover:bg-unc-dark px-4 py-2.5 rounded-lg transition-colors text-center"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function NavLink({ href, children, current }: { href: string; children: React.ReactNode; current: boolean }) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={`text-sm font-medium py-2 hover:text-gray-900 transition-colors relative group ${
        current ? 'text-gray-900' : 'text-gray-600'
      }`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-0.5 bg-unc-ink transition-all duration-300 ${
          current ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      ></span>
    </Link>
  );
}
