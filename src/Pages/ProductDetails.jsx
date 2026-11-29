
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!res.ok) throw new Error("Product not found");

        const data = await res.json();

        if (!data?.id) throw new Error("Product not found");

        setProduct(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 px-4">
        <h2 className="text-2xl text-red-500 font-bold">
          {error}
        </h2>

        <button
          onClick={() => navigate(-1)}
          className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

      <button
        onClick={() => navigate(-1)}
        className="mb-8 text-blue-600 font-semibold hover:underline"
      >
        ← Back
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-5 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        {/* Product Image */}
        <div className="flex items-center justify-center min-h-64 md:min-h-96">

          <img
            src={product.image}
            alt={product.title}
            className="w-full max-h-80 md:max-h-96 object-contain"
          />

        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <span className="text-blue-600 font-semibold uppercase text-sm">
            {product.category}
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-4 leading-relaxed">
            {product.title}
          </h1>

          <p className="text-yellow-500 mt-4">
            ★ {product.rating?.rate ?? "N/A"} / 5
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mt-6">
            ${product.price}
          </h2>

          <p className="text-slate-500 leading-8 mt-6">
            {product.description}
          </p>

          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-fit bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-4 mt-8 transition"
          >
            Back to Products
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;
