"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RegisterModal from "@/components/RegisterModal";

const links = [
  { label: "Discover", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Advertise", href: "/advertise" },
  { label: "Blog", href: "/blog" },
  { label: "Events", href: "/events" },
  { label: "Gifts", href: "/gifts" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <>
      <header className="bg-dark text-white">
        <nav className="mx-auto flex w-[90%] max-w-6xl flex-wrap items-center justify-between gap-4 py-4">
          <Link href="/" className="text-2xl font-bold">
            balma
          </Link>

          <ul className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={
                    pathname === href
                      ? "border-b-2 border-white pb-1 font-semibold"
                      : ""
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/" aria-label="Cart">
                🛒
              </Link>
            </li>
            <li>
              <button
                onClick={() => setRegisterOpen(true)}
                className="rounded-full bg-brand px-5 py-2 font-semibold text-dark"
              >
                Register
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </>
  );
}
