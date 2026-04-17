"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-full transition ${
      pathname === path
        ? "bg-indigo-100 text-indigo-600 font-semibold"
        : "text-gray-900 hover:bg-gray-100"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow p-4 flex justify-between items-center">
      {/* LOGO */}
      <div className="text-xl font-bold text-black">InnoHR</div>

      {/* NAV LINKS */}
      <nav className="flex gap-2">
        <Link href="/" className={linkClass("/")}>
          Home
        </Link>

        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>

        {/* <Link href="/attendance" className={linkClass("/attendance")}>
          Attendance
        </Link> */}
      </nav>
    </header>
  );
}