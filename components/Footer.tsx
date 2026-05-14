"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-[#C8A96A]/30 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-4 gap-16">

        {/* Brand Section */}
        <div>
          <h2 className="text-lg tracking-[0.3em] mb-6">
            CAFÉ <span className="text-[#C8A96A]">MINUTES</span>
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            A modern espresso bar built for slow mornings,
            intentional conversations, and perfectly crafted coffee.
          </p>

          <div className="flex gap-4 text-sm">
            <span className="border border-[#C8A96A] px-3 py-1 text-[#C8A96A] rounded-full">
              Est. 2024
            </span>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-sm tracking-widest text-[#C8A96A] mb-6">
            EXPLORE
          </h3>

          <ul className="space-y-3 text-sm text-gray-400">

            <li>
              <a href="#home" className="hover:text-[#C8A96A] transition">
                HOME
              </a>
            </li>

            <li>
              <a href="#menu" className="hover:text-[#C8A96A] transition">
                MENU
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-[#C8A96A] transition">
                ABOUT
              </a>
            </li>

            <li>
              <a href="#reservation" className="hover:text-[#C8A96A] transition">
                RESERVATION
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-[#C8A96A] transition">
                CONTACT
              </a>
            </li>

          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-sm tracking-widest text-[#C8A96A] mb-6">
            OPENING HOURS
          </h3>

          <ul className="space-y-2 text-sm text-gray-400">
            <li>Mon – Fri: 8:00 AM – 9:00 PM</li>
            <li>Saturday: 9:00 AM – 10:00 PM</li>
            <li>Sunday: 9:00 AM – 8:00 PM</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm tracking-widest text-[#C8A96A] mb-6">
            CONTACT
          </h3>

          <ul className="space-y-2 text-sm text-gray-400">
            <li>123 Brew Street</li>
            <li>Bengaluru, India</li>
            <li>+91 98765 43210</li>
            <li>hello@cafeminutes.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 text-center text-gray-500 text-xs tracking-wide">
        © {new Date().getFullYear()} Café Minutes. Crafted with intention.
      </div>

    </footer>
  );
}