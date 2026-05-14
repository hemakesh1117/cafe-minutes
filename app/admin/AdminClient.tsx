"use client";

import { useState, useEffect } from "react";

type Product = {
  _id: string;
  name: string;
  sku?: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  bestseller: boolean;
  image?: string;
  isActive?: boolean;
};

export default function AdminClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [toast, setToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/products");
      const data = await res.json();

      const safeData = Array.isArray(data)
        ? data
        : Array.isArray(data.products)
        ? data.products
        : [];

      setProducts(safeData);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "All",
    ...Array.from(new Set((products ?? []).map(p => p.category))),
  ];

  let filteredProducts = (products ?? [])
    .filter(p => {
      const val = search.toLowerCase();
      return (
        (p.name?.toLowerCase() || "").includes(val) ||
        (p.sku?.toLowerCase() || "").includes(val)
      );
    })
    .filter(p =>
      selectedCategory === "All" ? true : p.category === selectedCategory
    );

  if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "stock") {
    filteredProducts.sort((a, b) => a.stock - b.stock);
  } else {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  // ✏️ UPDATE PRODUCT
  const handleUpdate = async () => {
    if (!editingProduct) return;

    await fetch(`/api/products/${editingProduct._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProduct),
    });

    setEditingProduct(null);
    fetchProducts();
    showToast("Product updated ✅");
  };

  // 🗑 DELETE PRODUCT
  const handleDelete = async () => {
    if (!deleteProduct) return;

    await fetch(`/api/products/${deleteProduct._id}`, {
      method: "DELETE",
    });

    setDeleteProduct(null);
    fetchProducts();
    showToast("Product deleted 🗑");
  };

  return (
    <main className="min-h-screen bg-black text-white p-10 pt-28">

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 bg-[#C8A96A] text-black px-6 py-3 rounded-full">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl text-[#C8A96A]">Admin Panel</h1>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="p-2 border border-white/20 bg-black rounded"
        />

        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="p-2 bg-black border border-white/20 rounded"
        >
          {categories.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead className="text-[#C8A96A]">
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4} className="text-center py-10">
                Loading...
              </td>
            </tr>
          ) : filteredProducts.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-10 text-gray-500">
                No products found
              </td>
            </tr>
          ) : (
            filteredProducts.map(p => (
              <tr key={p._id} className="border-t border-white/10">
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>

                {/* 🔥 PROFESSIONAL BUTTONS */}
                <td className="space-x-2">
                  <button
                    onClick={() => setEditingProduct(p)}
                    className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteProduct(p)}
                    className="px-3 py-1 rounded bg-red-600 hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ✏️ EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#111] p-6 rounded-xl w-96 space-y-4">
            <h2 className="text-[#C8A96A]">Edit Product</h2>

            <input
              value={editingProduct.name}
              onChange={e =>
                setEditingProduct({ ...editingProduct, name: e.target.value })
              }
              className="w-full p-2 bg-black border border-white/20 rounded"
            />

            <input
              value={editingProduct.price}
              onChange={e =>
                setEditingProduct({
                  ...editingProduct,
                  price: Number(e.target.value),
                })
              }
              className="w-full p-2 bg-black border border-white/20 rounded"
            />

            <input
              value={editingProduct.stock}
              onChange={e =>
                setEditingProduct({
                  ...editingProduct,
                  stock: Number(e.target.value),
                })
              }
              className="w-full p-2 bg-black border border-white/20 rounded"
            />

            <div className="flex justify-between">
              <button
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-[#C8A96A] text-black rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🗑 DELETE MODAL */}
      {deleteProduct && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#111] p-6 rounded-xl text-center space-y-4">
            <p>Delete {deleteProduct.name}?</p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteProduct(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}