import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";

function Content() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen 
                    bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      {isLoggedIn ? (
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-green-600 dark:text-green-400">
            ✅ Welcome, You are Logged In!
          </h1>
          <LogoutButton />
        </div>
      ) : (
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">
            ❌ You are Logged Out!
          </h1>
          <LoginButton />
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Content />
    </AuthProvider>
  );
}

export default App;
