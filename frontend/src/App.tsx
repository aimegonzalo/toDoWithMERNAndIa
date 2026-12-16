import NavBar from "./components/NavBar";
import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import axios from "axios";
import type { User } from "./types/auth";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const response = await axios.get("api/users/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(response.data);
        } catch (err: unknown) {
          if (axios.isAxiosError(err)) {
            setError(
              err.response?.data?.message ?? "Failed to fetch user data",
            );

            if (err.response?.status === 401) {
              localStorage.removeItem("token");
              setUser(null);
            }
          } else {
            setError("Unexpected error while fetching user data");
          }
        }
      }
    };
    fetchUser();
  }, []);

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home user={user} error={error} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
