"use client";

import { useState } from "react";
import Image from "next/image";
import Hamburger from "@/assets/icons/Hamburger.png";
import { X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navContainerClass =
    "w-full py-5 px-4 sm:px-15 md:px-30 flex justify-between items-center  border-b border-neutral-800";
  const brandWrapperClass = "flex items-center gap-4";
  const lineClass = "h-0.5 w-6 sm:w-8 md:w-10 bg-white";
  const brandTextClass = "font-bold text-primary-200 text-lg md:text-xl";

  const menuItems = ["Home", "About", "Skills", "Projects", "FAQ", "Contact"];

  return (
    <>
      {/* NAVBAR UTAMA */}
      <nav className={`${navContainerClass} relative z-50 h-20`}>
        <div className={brandWrapperClass}>
          <div className={lineClass} />
          <h1 className={brandTextClass}>Lucky Yulianto.</h1>
        </div>

        {/* Tombol Hamburger: Hilang di desktop (hidden md:block) */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="focus:outline-none"
          >
            <Image
              src={Hamburger}
              alt="Menu"
              width={24}
              height={24}
              className="cursor-pointer"
            />
          </button>
        </div>

        {/* Menu Horizontal untuk Desktop (Tampil hanya di md ke atas) */}
        <ul className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-primary-200 transition-colors text-base"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* OVERLAY MENU (Mobile Only) */}
      <div
        className={`fixed inset-0 bg-black z-100 transition-all duration-500 ease-in-out pt-1.5 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* HEADER DI DALAM MENU (Tetap identik agar terlihat statis) */}
        <div className={`${navContainerClass}`}>
          <div className={brandWrapperClass}>
            <div className={lineClass} />
            <h1 className={brandTextClass}>Lucky Yulianto.</h1>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white cursor-pointer"
          >
            <X size={28} />
          </button>
        </div>

        {/* LIST MENU: Muncul dari ATAS ke BAWAH (Negative translate-y ke 0) */}
        <ul
          className={`mt-5 flex flex-col px-4 sm:px-15 gap-4 transition-transform duration-500 ease-out ${
            isOpen ? "translate-y-0" : "-translate-y-10"
          }`}
        >
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-white text-base hover:text-primary-200 transition-colors py-2"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
