"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
  const admin = localStorage.getItem("isAdmin");
  setIsAdmin(admin === "true");

  // ✅ Handle separate reservation page
  if (pathname === "/reservation") {
    setActiveSection("reservation");
    return;
  }

  const sections = [
    "home",
    "menu",
    "about",
    "reservation",
    "contact",
  ];

  const handleScroll = () => {
    const scrollPosition = window.scrollY + 150;

    for (const section of sections) {
      const element = document.getElementById(section);

      if (element) {
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;

        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActiveSection(section);
        }
      }
    }
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, [pathname]);

  const linkStyle = (section: string) =>
    `transition duration-300 cursor-pointer pb-1 ${
      activeSection === section
        ? "text-white border-b border-[#C8A96A]"
        : "text-[#C8A96A] hover:text-white"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-lg tracking-[0.35em] font-medium text-white hover:opacity-90 transition"
        >
          CAFÉ <span className="text-[#C8A96A]">MINUTES</span>
        </a>

        {/* Navigation Links */}
        <div className="flex gap-8 text-sm tracking-widest font-medium items-center">

          <a href="#home" className={linkStyle("home")}>
            HOME
          </a>

          <a href="#menu" className={linkStyle("menu")}>
            MENU
          </a>

          <a href="#about" className={linkStyle("about")}>
            ABOUT
          </a>

          <a href="#reservation" className={linkStyle("reservation")}>
            RESERVATION
          </a>

          <a href="#contact" className={linkStyle("contact")}>
            CONTACT
          </a>

          {/* ADMIN ONLY */}
          {isAdmin && (
            <>
              <Link
                href="/admin"
                className="text-[#C8A96A] hover:text-white transition duration-300"
              >
                ADMIN
              </Link>

              <button
                onClick={handleLogout}
                className="text-red-400 border border-red-400 px-3 py-1 rounded-full hover:bg-red-500 hover:text-white transition duration-300"
              >
                LOGOUT
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}