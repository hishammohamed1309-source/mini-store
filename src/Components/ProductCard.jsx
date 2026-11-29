
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 p-4 sm:p-5 flex flex-col">

      <div className="h-48 sm:h-52 flex items-center justify-center mb-5">

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />

      </div>

      <h3 className="font-semibold text-slate-800 line-clamp-2 min-h-12">
        {product.title}
      </h3>

      <p className="text-blue-600 font-bold text-xl mt-3">
        ${product.price}
      </p>

      <div className="flex justify-between items-center gap-2 mt-5">

        <span className="text-yellow-500 text-sm">
          ★ {product.rating?.rate ?? "N/A"}
        </span>

        <Link
          to={`/products/${product.id}`}
          className="bg-blue-600 text-white text-sm px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Details
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;
