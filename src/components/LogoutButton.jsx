import { useAuth } from "../context/AuthContext";

function LogoutButton() {
  const { logout } = useAuth();

  return (
    <button
      onClick={logout}
      className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
    >
      Logout
    </button>
  );
}

export default LogoutButton;
