import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export default async function Home() {
  await connectDB();

  const products = await Product.find({
    $or: [
      { isActive: true },
      { isActive: { $exists: false } },
    ],
  }).sort({ createdAt: -1 });

  return (
    <main
      id="home"
      className="relative min-h-screen bg-black text-white overflow-hidden"
    >

      {/* HERO SECTION */}
      <section className="relative min-h-screen pt-32">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2070&auto=format&fit=crop')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/85" />

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6">

          <div
            className="bg-black/50 backdrop-blur-xl border border-[#C8A96A]/30
                       rounded-2xl p-20 text-center max-w-4xl
                       shadow-[0_0_80px_rgba(0,0,0,0.8)] fade-up"
          >

            <div className="w-16 h-[1px] bg-[#C8A96A] mx-auto mb-12" />

            <h1 className="text-7xl md:text-[90px] font-light leading-[0.95] tracking-tight mb-10">
              Crafted
              <br />
              <span className="text-[#C8A96A]">Intention</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-14 max-w-2xl mx-auto">
              A refined space where every detail matters —
              from bean selection to the final pour.
            </p>

            <a
              href="#menu"
              className="inline-block text-sm tracking-[0.3em] border border-[#C8A96A]
                         text-[#C8A96A] px-12 py-4 hover:bg-[#C8A96A]
                         hover:text-black transition duration-500 rounded-full"
            >
              VIEW MENU
            </a>

          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section
        id="menu"
        className="relative z-10 bg-[#0B0B0B] text-[#F5F5F5] px-6 md:px-16 py-24"
      >

        <h1 className="text-5xl md:text-6xl font-light tracking-[0.2em] mb-20 text-center">
          Our <span className="text-[#C8A96A]">Menu</span>
        </h1>

        <div className="grid md:grid-cols-3 gap-12">
          {products.map((product: any) => (
            <div
              key={product._id}
              className="bg-[#111111] rounded-2xl overflow-hidden
                         shadow-[0_0_40px_rgba(200,169,106,0.05)]
                         hover:shadow-[0_0_60px_rgba(200,169,106,0.15)]
                         hover:scale-[1.02]
                         transition-all duration-500"
            >

              {/* Image */}
              {product.image && (
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover transition duration-700 hover:scale-110"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-8">
                <h2 className="text-2xl font-light tracking-wide mb-3">
                  {product.name}
                </h2>

                <p className="text-[#A3A3A3] text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                <p className="text-xl text-[#C8A96A] font-medium mb-4">
                  ₹{product.price}
                </p>

                {product.bestseller && (
                  <span
                    className="inline-block text-xs tracking-[0.2em]
                               text-[#C8A96A] border border-[#C8A96A]
                               px-4 py-2 rounded-full"
                  >
                    BESTSELLER
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-black text-white px-6 md:px-16 py-32 text-center"
      >
        <h2 className="text-5xl font-light mb-8">
          About <span className="text-[#C8A96A]">Us</span>
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed text-lg">
          Café Minutes is a refined coffee experience designed for slow mornings,
          intentional conversations, and handcrafted espresso moments.
          Every cup is brewed with precision, passion, and purpose.
        </p>
      </section>

      {/* RESERVATION SECTION */}
      <section
        id="reservation"
        className="bg-[#0B0B0B] text-white px-6 md:px-16 py-32 text-center"
      >
        <h2 className="text-5xl font-light mb-8">
          Reserve a <span className="text-[#C8A96A]">Table</span>
        </h2>

        <p className="text-gray-400 mb-10">
          Book your perfect coffee moment with us.
        </p>

        <a
        href="/reservation"
        className="inline-block border border-[#C8A96A] text-[#C8A96A]
                  px-10 py-4 rounded-full
                  hover:bg-[#C8A96A]
                  hover:text-black
                  transition duration-300"
        >
        RESERVE NOW
      </a>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-black text-white px-6 md:px-16 py-32 text-center"
      >
        <h2 className="text-5xl font-light mb-8">
          Contact <span className="text-[#C8A96A]">Us</span>
        </h2>

        <div className="space-y-4 text-gray-400 text-lg">
          <p>📍 Bangalore, India</p>
          <p>☕ cafeminutes@email.com</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </section>

    </main>
  );
}