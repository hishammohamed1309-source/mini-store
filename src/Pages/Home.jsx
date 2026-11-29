
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

      <div className="bg-blue-950 rounded-3xl p-7 sm:p-12 md:p-20 text-white flex flex-col items-start gap-6">

        <span className="text-blue-300 font-semibold text-sm">
          WELCOME TO MINI STORE
        </span>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold max-w-2xl leading-tight">
          Discover Your Favorite Products
        </h1>

        <p className="text-slate-300 max-w-xl text-base sm:text-lg leading-8">
          Find amazing products at great prices.
          Shopping made simple and easy.
        </p>

        <Link
          to="/products"
          className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-xl font-semibold transition"
        >
          Shop Now
        </Link>

      </div>

      <div className="text-center mt-16">

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Why Choose Mini Store?
        </h2>

        <p className="text-slate-500 mt-4">
          Quality products and a simple shopping experience.
        </p>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10">

        {[
          "Quality Products",
          "Great Prices",
          "Easy Shopping",
        ].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl p-8 text-center shadow-sm"
          >
            <h3 className="font-bold text-xl text-blue-700">
              {item}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Home;
