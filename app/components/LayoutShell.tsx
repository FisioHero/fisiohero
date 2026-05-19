"use client";

import Link from "next/link";
import { useState } from "react";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const links = [
    {
      name: "Dashboard",
      href: "/dashboard",
    },
    {
      name: "Club",
      href: "/club",
    },
    {
      name: "Consultorio",
      href: "/clinic",
    },
    {
      name: "Análisis",
      href: "/analysis",
    },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 bg-black text-white p-6 flex-col justify-between">
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-full bg-[#E1261C] flex items-center justify-center">
              <span className="font-black text-xl">
                FH
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-black">
                Plataforma
                <span className="text-[#E1261C]">
                  {" "}
                  HERO
                </span>
              </h1>

              <p className="text-zinc-400 text-sm">
                Sports Science
              </p>
            </div>
          </div>

          <nav className="space-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-5 py-4 rounded-2xl hover:bg-zinc-900 transition-all text-zinc-300 font-semibold"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-4">
          <p className="font-bold">
            Dr. Franco
          </p>

          <p className="text-zinc-400 text-sm">
            Fisioterapia deportiva
          </p>
        </div>
      </aside>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black text-white p-6 md:hidden">
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-3xl font-black">
              Plataforma
              <span className="text-[#E1261C]">
                {" "}
                HERO
              </span>
            </h1>

            <button
              onClick={() =>
                setMenuOpen(false)
              }
              className="text-4xl"
            >
              ×
            </button>
          </div>

          <nav className="space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="block bg-zinc-900 px-5 py-5 rounded-2xl text-xl font-semibold"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Main */}
      <main className="flex-1">
        <div className="md:hidden bg-black text-white px-5 py-4 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-2xl font-black">
            Plataforma
            <span className="text-[#E1261C]">
              {" "}
              HERO
            </span>
          </h1>

          <button
            onClick={() =>
              setMenuOpen(true)
            }
            className="text-3xl"
          >
            ☰
          </button>
        </div>

        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}