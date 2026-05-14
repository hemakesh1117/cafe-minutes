import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export default async function MenuPage() {
  await connectDB();

  const products = await Product.find({
  $or: [
    { isActive: true },
    { isActive: { $exists: false } },
  ],
}).sort({ createdAt: -1 });

  return (
    <main className="min-h-screen pt-32 bg-[#0B0B0B] text-[#F5F5F5] px-6 md:px-16 py-20">
      
      {/* Elegant Heading */}
      <h1 className="text-5xl md:text-6xl font-light tracking-[0.2em] mb-20 text-center">
        Our <span className="text-[#C8A96A]">Menu</span>
      </h1>

      {/* Product Grid */}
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
            {/* Product Image */}
            {product.image && (
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover 
                             transition duration-700 
                             hover:scale-110"
                />
              </div>
            )}

            {/* Product Details */}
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
                <span className="inline-block text-xs tracking-[0.2em] 
                                 text-[#C8A96A] border border-[#C8A96A] 
                                 px-4 py-2 rounded-full">
                  BESTSELLER
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}