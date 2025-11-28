import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from FakeStoreAPI
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navigation */}
      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
        <h1 className="text-xl font-semibold">Product Management App</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/add-product" className="hover:underline">Add Product</Link>
        </div>
      </nav>

      {/* Product Dashboard */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Product Dashboard</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-contain mb-3"
              />
              <h3 className="font-semibold text-sm mb-1">{product.title}</h3>
              <p className="text-gray-700 font-bold">${product.price}</p>
              <p className="text-gray-500 text-sm">{product.category}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Home;
