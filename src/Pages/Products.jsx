
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => {
        if (!res.ok) throw new Error("Categories loading failed");
        return res.json();
      })
      .then(setCategories)
      .catch(console.error);
  }, []);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const url = selectedCategory
          ? `https://fakestoreapi.com/products/category/${encodeURIComponent(selectedCategory)}`
          : "https://fakestoreapi.com/products";

        const res = await fetch(url);

        if (!res.ok) throw new Error("Something went wrong");

        const data = await res.json();
        setProducts(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [selectedCategory]);

  const handleCategoryChange = (e) => {
    const value = e.target.value;

    if (value) {
      setSearchParams({ category: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-10">

        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            Our Products
          </h1>

          <p className="text-slate-500 mt-2">
            Explore our latest collection
          </p>
        </div>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="w-full md:w-64 p-3 rounded-xl border border-slate-300 bg-white outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

      </div>

      {loading ? (
        <div className="text-center py-20 text-xl">
          Loading Products...
        </div>
      ) : error ? (
        <div className="text-center py-20 text-red-500">
          {error}
        </div>
      ) : (
        <>
          <p className="text-slate-500 mb-6">
            Showing {products.length} products
          </p>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          {products.length === 0 && (
            <p className="text-center py-10">
              No products found.
            </p>
          )}
        </>
      )}

    </section>
  );
}

export default Products;
