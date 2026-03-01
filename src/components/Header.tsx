"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const productLinks = [
  { label: "Portfolio & sites", href: "#" },
  { label: "Energy data & analytics", href: "#" },
  { label: "Billing & invoicing", href: "#" },
  { label: "Customer platform", href: "#" },
  { label: "O&M & alerts", href: "#" },
  { label: "Integrations", href: "#" },
];

const solutionsLinks = [
  { label: "Asset managers", href: "#" },
  { label: "O&M providers", href: "#" },
  { label: "By portfolio size", href: "#" },
];

const resourcesLinks = [
  { label: "Blog", href: "#" },
  { label: "Help center", href: "#" },
  { label: "Contact", href: "#" },
];

function NavDropdown({
  label,
  links,
  open,
  onOpen,
  onClose,
}: {
  label: string;
  links: { label: string; href: string }[];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className="flex items-center gap-1 py-6 text-sm font-medium text-neutral-700 hover:text-neutral-900"
        aria-expanded={open}
      >
        {label}
        <svg
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[220px] rounded-lg border border-neutral-200 bg-white py-2 shadow-lg">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [productOpen, setProductOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="relative h-6 w-auto">
            <Image
              src="/metris-logo.png"
              alt="Metris"
              width={120}
              height={24}
              className="h-6 w-auto"
              priority
            />
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <NavDropdown
            label="Product"
            links={productLinks}
            open={productOpen}
            onOpen={() => {
              setProductOpen(true);
              setSolutionsOpen(false);
              setResourcesOpen(false);
            }}
            onClose={() => setProductOpen(false)}
          />
          <NavDropdown
            label="Solutions"
            links={solutionsLinks}
            open={solutionsOpen}
            onOpen={() => {
              setSolutionsOpen(true);
              setProductOpen(false);
              setResourcesOpen(false);
            }}
            onClose={() => setSolutionsOpen(false)}
          />
          <Link
            href="#"
            className="py-6 text-sm font-medium text-neutral-700 hover:text-neutral-900"
          >
            Customers
          </Link>
          <NavDropdown
            label="Resources"
            links={resourcesLinks}
            open={resourcesOpen}
            onOpen={() => {
              setResourcesOpen(true);
              setProductOpen(false);
              setSolutionsOpen(false);
            }}
            onClose={() => setResourcesOpen(false)}
          />
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
          >
            Log in
          </Link>
          <Link
            href="#demo"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            See it in action
          </Link>
        </div>
      </div>
    </header>
  );
}
