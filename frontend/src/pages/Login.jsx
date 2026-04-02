import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6 font-sans">

      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1 className="text-3xl font-bold text-gray-800">
            Connect <span className="text-[#FF4D4D]">CRM</span>
          </h1>
        </div>
        <p className="text-gray-500">Welcome back! Please enter your details.</p>
      </div>


      <div className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200 w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="relative">
            <label className="text-sm font-medium text-gray-700 mb-1 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input
                type="email"
                name="email"
                placeholder="admin@example.com"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-100 focus:border-red-400 outline-none transition-all"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

        
          <div className="relative">
            <div className="flex justify-between items-center mb-1">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <Link to="/forgot-password" size={18} className="text-xs text-red-500 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-100 focus:border-red-400 outline-none transition-all"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

   
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF4D4D] hover:bg-red-600 text-white font-semibold py-3 rounded-xl shadow-lg shadow-red-100 flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Sign In"}
            {!loading && <LogIn size={18} />}
          </button>
        </form>

        {message && (
          <div className="mt-6 flex items-center gap-2 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm animate-pulse">
            <AlertCircle size={18} />
            <span>{message}</span>
          </div>
        )}

   
        <p className="text-center text-gray-500 mt-8 text-sm">
          Don't have an account?{" "}
          <Link to="/" className="text-red-500 font-semibold hover:underline">
            Sign up for free
          </Link>
        </p>
      </div>

    </div>
  );
}

export default Login;