"use client";

import { useState } from "react";

export default function ReservationPage() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // fake reservation success
    setSuccess(true);
  };

  // ✅ SUCCESS SCREEN
  if (success) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div
          className="bg-[#111111] border border-[#C8A96A]/30
                     rounded-3xl p-12 text-center max-w-2xl
                     shadow-[0_0_60px_rgba(200,169,106,0.1)]"
        >

          <div className="text-6xl mb-6">☕</div>

          <h1 className="text-5xl font-light mb-6">
            Reservation <span className="text-[#C8A96A]">Confirmed</span>
          </h1>

          <p className="text-gray-400 leading-relaxed mb-10">
            Your table has been successfully reserved.
            We look forward to serving you at Café Minutes.
          </p>

          <a
            href="/"
            className="inline-block border border-[#C8A96A]
                       text-[#C8A96A] px-10 py-4 rounded-full
                       hover:bg-[#C8A96A]
                       hover:text-black
                       transition duration-300"
          >
            RETURN HOME
          </a>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-32">

      <div className="max-w-3xl mx-auto bg-[#111111] border border-[#C8A96A]/20 rounded-3xl p-10">

        {/* Heading */}
        <h1 className="text-5xl font-light text-center mb-4">
          Reserve a <span className="text-[#C8A96A]">Table</span>
        </h1>

        <p className="text-gray-400 text-center mb-12">
          Book your perfect coffee experience.
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* Names */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />

            <input
              type="text"
              placeholder="Last Name"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />
          </div>

          {/* Contact */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="email"
              placeholder="Email Address"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />
          </div>

          {/* Date & Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="date"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />

            <input
              type="time"
              required
              className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
            />
          </div>

          {/* Guests */}
          <input
            type="number"
            placeholder="Number of Guests"
            required
            className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
          />

          {/* Payment */}
          <select
            required
            className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-[#C8A96A]"
          >
            <option value="">Payment Method</option>
            <option>UPI</option>
            <option>Credit Card</option>
            <option>Cash at Café</option>
          </select>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#C8A96A] text-black py-4 rounded-xl
                       hover:opacity-90 transition duration-300
                       tracking-[0.2em] font-medium"
          >
            CONFIRM RESERVATION
          </button>

        </form>
      </div>
    </main>
  );
}