import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth";
import { login, logout } from "./Store/authSlice";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData));
        } else {
          dispatch(logout());
        }
      })
      .catch((err) => console.log("There is an error:", err))
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) {
    // While checking session
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-100">
      <Header />
      <main className="flex-grow p-4">
        <h1 className="text-2xl font-bold">Welcome to the App!</h1>
      </main>
      <Footer />
    </div>
  );
}

export default App;
