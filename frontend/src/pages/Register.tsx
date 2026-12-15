import { useNavigate } from "react-router-dom";
import axios from "axios";
import type { User } from "../types/auth";
import { useState, type ChangeEvent, type SubmitEvent } from "react";

type LoginProps = {
  setUser: (user: User) => void;
};

export default function Register({ setUser }: LoginProps) {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username:"",
    email: "",
    password: "",
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/users/register", formData);
      localStorage.setItem("token", res.data.token);
      setUser(res.data);
      navigate("/");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message ?? "Registration Failed");
      } else {
        setError("Registration Failed");
      }
    }
  };
  return (
    <div className="main-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-200">
        <h2 className=" text-2x1 font-bold mb-6 text-center text-gray-800">
          Registro
        </h2>
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit}>
         <div className="mb-4">
            <label className="block text-gray-600 text-sm font-mediu, mb-1">
              Usuario
            </label>
            <input
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Ingrese su usuario"
              type="username"
              name="username"
              value={formData.username}
              autoComplete="off"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 text-sm font-mediu, mb-1">
              Email
            </label>
            <input
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Ingrese su Email"
              type="email"
              name="email"
              value={formData.email}
              autoComplete="off"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-600 text-sm font-mediu, mb-1">
              Password
            </label>
            <input
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Ingrese su contraseña"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 font-medium cursor-pointer">
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
}
