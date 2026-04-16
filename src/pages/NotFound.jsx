import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-4">

      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <p className="text-xl mt-4 mb-6 text-center">
        Oops! Page not found.
      </p>

      <button
        onClick={() => navigate("/home")}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl"
      >
        Go Home
      </button>

    </div>
  );
}

export default NotFound;