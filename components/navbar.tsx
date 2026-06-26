"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Clientes", href: "/Clientes" },
  { label: "Facturas", href: "/Facturas" },
  { label: "Perfiles", href: "/Perfiles" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-pink-100 bg-white/90 shadow-[0_8px_30px_-15px_rgba(236,72,153,0.35)] backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-[0.2em] text-zinc-900">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-400 text-sm font-bold text-white">
            S
          </span>
          <span>Sweet</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-pink-500"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center rounded-full border border-pink-100 bg-pink-50 px-3 py-2">
            <input
              type="text"
              placeholder="Buscar"
              className="w-28 bg-transparent text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
            />
          </div>
          <Link
            href="/"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700"
          >
            Iniciar sesión
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-pink-100 bg-pink-50 p-2 text-zinc-700 md:hidden"
          aria-label="Abrir menú"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-pink-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-pink-50 hover:text-pink-500"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/"
              className="mt-2 rounded-full bg-zinc-900 px-3 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
