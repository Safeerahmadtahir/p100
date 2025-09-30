"use client";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          MySite
        </Link>
        <div className="space-x-6 hidden md:block">
          <Link href="/" className="hover:text-gray-200 transition">Home</Link>
          <Link href="/about" className="hover:text-gray-200 transition">About</Link>
          <Link href="/contact" className="hover:text-gray-200 transition">Contact</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden">☰</button>
      </div>
      {open && (
        <div className="md:hidden bg-secondary px-4 py-2">
          <Link href="/" className="block py-1">Home</Link>
          <Link href="/about" className="block py-1">About</Link>
          <Link href="/contact" className="block py-1">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
