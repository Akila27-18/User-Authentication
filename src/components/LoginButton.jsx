import { useAuth } from "../context/AuthContext";

function LoginButton() {
  const { login } = useAuth();

  return (
    <button
      onClick={login}
      className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
    >
      Login
    </button>
  );
}

export default LoginButton;
