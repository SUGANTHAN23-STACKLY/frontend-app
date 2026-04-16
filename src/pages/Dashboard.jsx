import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Dashboard() {
  const navigate = useNavigate();

  const { user, darkMode, setDarkMode, apiMessage } =
    useContext(AppContext);

  const [time, setTime] = useState("");

  /* LIVE CLOCK */
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* SAFE localStorage GET (IMPORTANT FOR TESTS) */
  const getTheme = () => {
    try {
      return window?.localStorage?.getItem("theme");
    } catch (e) {
      return null;
    }
  };

  /* LOAD THEME */
  useEffect(() => {
    const savedTheme = getTheme();

    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, [setDarkMode]);

  /* SAVE THEME */
  useEffect(() => {
    try {
      window?.localStorage?.setItem(
        "theme",
        darkMode ? "dark" : "light"
      );
    } catch (e) {
      // ignore in test env
    }
  }, [darkMode]);

  const logout = () => {
    try {
      window?.localStorage?.removeItem("token");
    } catch (e) {}

    navigate("/");
  };

  const cardStyle = darkMode
    ? "bg-gray-800 text-white"
    : "bg-white text-black";

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* SIDEBAR */}
      <div
        className={`w-full md:w-64 p-6 ${
          darkMode ? "bg-gray-800" : "bg-white shadow-lg"
        }`}
      >
        <h1 className="text-2xl font-bold mb-8">
          🚀 Admin Panel
        </h1>

        <ul className="space-y-4 font-medium">
          <li
            onClick={() => navigate("/dashboard")}
            className="cursor-pointer hover:text-blue-500"
          >
            Dashboard
          </li>

          <li
            onClick={() => navigate("/users")}
            className="cursor-pointer hover:text-blue-500"
          >
            Users
          </li>

          <li
            onClick={() => navigate("/profile/1")}
            className="cursor-pointer hover:text-blue-500"
          >
            Profile
          </li>

          <li
            onClick={logout}
            className="cursor-pointer text-red-500"
          >
            Logout
          </li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-4 sm:p-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              Welcome Back 👋
            </h2>

            <p className="text-sm opacity-70 mt-1">
              {time}
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl"
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* WELCOME CARD */}
        <div className={`p-6 rounded-2xl shadow-md mb-8 ${cardStyle}`}>
          <h3 className="text-xl font-bold mb-2">
            Hello {user?.name || "User"}
          </h3>

          <p>Email: {user?.email || "Not Available"}</p>

          <p className="text-green-500 mt-2">
            {apiMessage || "Dashboard Loaded Successfully"}
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className={`p-6 rounded-2xl shadow-md ${cardStyle}`}>
            <p className="opacity-70">Total Users</p>
            <h4 className="text-4xl font-bold mt-2">120</h4>
          </div>

          <div className={`p-6 rounded-2xl shadow-md ${cardStyle}`}>
            <p className="opacity-70">Revenue</p>
            <h4 className="text-4xl font-bold mt-2">₹45K</h4>
          </div>

          <div className={`p-6 rounded-2xl shadow-md ${cardStyle}`}>
            <p className="opacity-70">Orders</p>
            <h4 className="text-4xl font-bold mt-2">78</h4>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className={`p-6 rounded-2xl shadow-md ${cardStyle}`}>
          <h3 className="text-xl font-bold mb-4">
            Recent Activity
          </h3>

          <ul className="space-y-3">
            <li>✅ New user registered</li>
            <li>💰 Payment received</li>
            <li>📦 Order shipped</li>
            <li>🔔 New notification</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;