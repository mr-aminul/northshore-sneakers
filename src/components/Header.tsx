"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { shop } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/drops", label: "Drops" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-mark" onClick={() => setOpen(false)}>
          <span className="brand-mark__name">{shop.name}</span>
          <span className="brand-mark__place">{shop.city}</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span />
          <span />
        </button>

        <nav id="site-nav" className={`site-nav ${open ? "is-open" : ""}`}>
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            const label =
              link.href === "/cart" && itemCount > 0
                ? `Cart (${itemCount})`
                : link.label;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "is-active" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <a className="btn btn-primary btn-compact" href={shop.phoneHref}>
            Call the shop
          </a>
        </nav>
      </div>
    </header>
  );
}
