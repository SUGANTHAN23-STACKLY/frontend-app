import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-black text-white h-screen p-5">
      <h1 className="text-2xl mb-5">Admin</h1>

      <Link to="/dashboard" className="block mb-3">Dashboard</Link>
      <Link to="/profile/1" className="block">Profile</Link>
    </div>
  );
}

export default Sidebar;