"use client";

import { useState } from "react";
import Image from "next/image";

const navItems = [
  { label: "خانه", href: "/" },
  { label: "محصولات", href: "/products", hasDropdown: true },
  { label: "درباره ما", href: "/about" },
  { label: "بلاگ", href: "/blog" },
  { label: "تماس با ما", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-[26px] z-20">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4">
        <Image src="/assets/logo.svg" alt="لاویا" width={135} height={33} priority />

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.hasDropdown ? (
                  <a
                    href={item.href}
                    className="group flex items-center gap-1.5 text-base text-ink transition-colors hover:text-brand"
                  >
                    <span>{item.label}</span>
                    <Image
                      src="/assets/icon-chevron-down.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                  </a>
                ) : (
                  <a
                    href={item.href}
                    className="text-base text-ink transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <Image
          src="/assets/header-utility-icons.svg"
          alt="جستجو، سبد خرید و حساب کاربری"
          width={138}
          height={38}
          className="hidden lg:block"
        />

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-ink transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        className={`mx-4 mt-3 overflow-hidden rounded-md bg-white shadow-lg transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-start gap-1 px-6 py-4">
          {navItems.map((item) => (
            <li key={item.label} className="w-full">
              <a
                href={item.href}
                className="block w-full py-2 text-start text-base text-ink transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
