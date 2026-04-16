import { useNavigate } from "react-router-dom";

function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-red-50 px-4">

      <h1 className="text-5xl font-bold text-red-600 mb-4">
        Something Went Wrong
      </h1>

      <p className="text-lg text-center mb-6">
        Please try again later.
      </p>

      <button
        onClick={() => navigate("/home")}
        className="bg-red-600 text-white px-6 py-3 rounded-xl"
      >
        Back Home
      </button>

    </div>
  );
}

export default ErrorPage;