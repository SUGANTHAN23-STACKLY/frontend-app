import { useParams, useNavigate } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <button
        onClick={() => navigate("/home")}
        className="mb-5 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back
      </button>

      <h1 className="text-3xl font-bold">
        Profile ID: {id}
      </h1>

      <p className="mt-3">
        Email: user@gmail.com
      </p>

      <p>
        Followers: 150
      </p>
    </div>
  );
}

export default Profile;