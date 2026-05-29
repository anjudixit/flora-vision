import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import { FaLeaf, FaGoogle } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });

      // Save user + token
      login(res.data);

      // Redirect to home
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FBF8] flex items-center justify-center px-6 py-10">
      <div className="max-w-6xl w-full bg-white rounded-[40px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex relative bg-linear-to-br from-[#1B4332] via-[#2F6E52] to-[#40916C] p-14 text-white flex-col justify-between overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <FaLeaf className="text-3xl text-[#D8F3DC]" />
              <h1 className="text-3xl font-bold font-playfair">
                Flora Vision
              </h1>
            </div>

            <h2 className="text-5xl font-bold mt-12">
              Welcome Back 🌿
            </h2>

            <p className="mt-5 text-[#D7EFE2] text-lg">
              Continue your green journey
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-4xl font-bold text-[#1B4332]">
              Login
            </h2>

            <p className="text-[#6B8E7E] mt-2">
              Welcome back!
            </p>

            <form
              onSubmit={handleLogin}
              className="mt-8 space-y-5"
            >
              {/* EMAIL */}
              <div>
                <label className="text-sm font-medium">
                  Email
                </label>
                <div className="relative mt-2">
                  <FiMail className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full border rounded-2xl py-3 pl-12"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-sm font-medium">
                  Password
                </label>
                <div className="relative mt-2">
                  <FiLock className="absolute left-4 top-4 text-gray-400" />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="w-full border rounded-2xl py-3 pl-12 pr-12"
                    placeholder="Enter password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-4 top-4"
                  >
                    {showPassword ? (
                      <FiEyeOff />
                    ) : (
                      <FiEye />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-red-500 text-sm">
                  {error}
                </p>
              )}

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2F6E52] text-white py-3 rounded-2xl"
              >
                {loading
                  ? "Logging in..."
                  : "Login"}
              </button>

              {/* GOOGLE */}
              <button className="w-full border py-3 rounded-2xl flex justify-center gap-2">
                <FaGoogle />
                Continue with Google
              </button>
            </form>

            <p className="text-center mt-6">
              Don’t have an account?{" "}
              <span
                className="text-[#2F6E52] font-semibold cursor-pointer"
                onClick={() =>
                  navigate("/signup")
                }
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
