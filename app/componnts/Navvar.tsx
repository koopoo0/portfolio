'use client'; // ← これを一番上に追加

import { useState } from 'react';
import Image from 'next/image';

const navLinkClass =
  'text-[rgb(var(--color-text-strong))] text-base font-bold transition hover:text-[rgb(var(--color-text-primary))] focus:outline-none focus-visible:underline';
const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-[rgb(var(--border))] bg-[rgb(var(--surface))]/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="flex items-center h-full hover:opacity-80 transition">
          <div className="relative h-24 w-24">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" priority />
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </a>
          ))}

          {/* Contact ボタン */}
          <a
            href="#contact"
            className="
      inline-flex items-center justify-center
      rounded-xl
      px-6 py-2.5
      text-base
      font-bold
      text-[rgb(var(--color-accent-text))]

      bg-gradient-to-r
      from-[rgb(var(--color-accent))]
      to-[rgb(var(--color-accent-hover))]

      shadow-md ring-5 ring-white/20
      transition
      hover:shadow-lg hover:scale-[1.03] hover:brightness-110
    "
          >
            Contact
          </a>
        </nav>
        <button
          className="md:hidden p-2 rounded focus:outline-none focus:ring"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✖️' : '☰'}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-6 pb-4 text-sm">
          <a href="#works" className={navLinkClass} onClick={() => setIsOpen(false)}>
            Works
          </a>
          <a href="#about" className={navLinkClass} onClick={() => setIsOpen(false)}>
            About
          </a>
          <a
            href="#contact"
            className="
    mt-2
    inline-flex
    items-center
    justify-center
    rounded-full

    px-6 py-3
    text-sm font-semibold text-white

    bg-gradient-to-r
    from-[rgb(var(--color-accent))]
    to-[rgb(var(--color-accent-hover))]

    shadow-md
    transition
    hover:shadow-lg
  "
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
