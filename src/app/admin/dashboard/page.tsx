"use client";

import { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    stock: "",
  });

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async () => {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      name: "",
      description: "",
      price: "",
      image: "",
      stock: "",
    });

    fetchProducts();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Add Product Form */}
      <div className="grid gap-2 mb-6">
        <input
          placeholder="Name"
          className="border p-2"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <input
          placeholder="Description"
          className="border p-2"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <input
          placeholder="Price"
          className="border p-2"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />
        <input
          placeholder="Image URL"
          className="border p-2"
          value={form.image}
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />
        <input
          placeholder="Stock"
          className="border p-2"
          value={form.stock}
          onChange={(e) =>
            setForm({ ...form, stock: e.target.value })
          }
        />

        <button
          onClick={handleAdd}
          className="bg-black text-white p-2"
        >
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div className="grid gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="border p-3 flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold">{p.name}</h2>
              <p>Price: ${p.price}</p>
              <p>
                Stock:{" "}
                <span
                  className={
                    p.stock <= 5 ? "text-red-500" : ""
                  }
                >
                  {p.stock}
                </span>
              </p>

              {p.stock <= 5 && (
                <p className="text-red-600 font-bold">
                  Low Stock ⚠
                </p>
              )}
            </div>

            <button
              onClick={() => handleDelete(p.id)}
              className="bg-red-500 text-white px-3 py-1"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}