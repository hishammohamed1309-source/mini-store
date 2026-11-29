
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-5 text-center">

      <h1 className="text-8xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-3xl font-bold text-slate-800 mt-5">
        Page Not Found
      </h2>

      <p className="text-slate-500 mt-4">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-8 py-3 rounded-xl mt-8 hover:bg-blue-700 transition"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;
