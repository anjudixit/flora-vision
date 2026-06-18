import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUser,
} from "react-icons/fi";
import { FaLeaf, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    console.log("Signup clicked");

    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });



      console.log("SIGNUP SUCCESS:", res.data);

      alert("Signup successful 🎉");

      navigate("/login");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert(err.response?.data?.message || "Signup failed");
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
              <h1 className="text-3xl font-bold">
                Flora Vision
              </h1>
            </div>

            <h2 className="text-5xl font-bold mt-12">
              Start Your Green Journey 🌿
            </h2>

            <p className="mt-5 text-[#D7EFE2] text-lg">
              Create your account and explore plants
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">

            <h2 className="text-4xl font-bold text-[#1B4332]">
              Create Account
            </h2>

            <form
              className="mt-8 space-y-5"
              onSubmit={handleSignup}
            >

              {/* NAME */}
              <div>
                <label className="text-sm">Full Name</label>
                <div className="relative mt-2">
                  <FiUser className="absolute left-4 top-4" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-2xl py-3 pl-12"
                    placeholder="Enter name"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-sm">Email</label>
                <div className="relative mt-2">
                  <FiMail className="absolute left-4 top-4" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border rounded-2xl py-3 pl-12"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-sm">Password</label>
                <div className="relative mt-2">
                  <FiLock className="absolute left-4 top-4" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border rounded-2xl py-3 pl-12 pr-12"
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="text-sm">Confirm Password</label>
                <div className="relative mt-2">
                  <FiLock className="absolute left-4 top-4" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    className="w-full border rounded-2xl py-3 pl-12 pr-12"
                    placeholder="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-4"
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#2F6E52] text-white py-3 rounded-2xl"
              >
                Create Account
              </button>

              {/* GOOGLE */}
              <button
                type="button"
                className="w-full border py-3 rounded-2xl flex justify-center gap-2"
              >
                <FaGoogle />
                Sign up with Google
              </button>
            </form>

            <p className="text-center mt-6">
              Already have an account?{" "}
              <span
                className="text-[#2F6E52] cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
