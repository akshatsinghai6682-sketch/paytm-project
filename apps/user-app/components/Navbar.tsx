"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Home" },
  { href: "/shop", label: "Store" },
  { href: "/transfer", label: "Add Money" },
  { href: "/p2p", label: "Send" },
  { href: "/transactions", label: "History" },
];

export function Navbar() {
  const { data } = useSession();
  const pathname = usePathname();
  const user = data?.user;
  const initial = (user?.name || user?.email || "U").trim().charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-accent">
            <LogoMark />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink-900">
            Pay<span className="text-brand-600">Flow</span>
          </span>
        </Link>

        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-ink-900 text-white"
                      : "text-ink-500 hover:bg-ink-900/5 hover:text-ink-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink-900">
                {initial}
              </span>
              {user.name && (
                <span className="max-w-[140px] truncate text-sm font-semibold text-ink-900">
                  {user.name}
                </span>
              )}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/signin" })}
              className="rounded-full border border-ink-900/15 px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            href="/signin"
            className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-ink-700"
          >
            Log in
          </Link>
        )}
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M5 8h11m0 0-3.5-3.5M16 8l-3.5 3.5M19 16H8m0 0 3.5-3.5M8 16l3.5 3.5" />
    </svg>
  );
}
