import { Shield } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { loginUser } from "../Api/auth";
import { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email,
        password
      });

      console.log("Login Success:", response.data);

    } catch (error) {
      console.log("Login Error:", error.response?.data);
    }
  };

  return (

    <div className="min-h-screen bg-slate-300 flex items-center justify-center px-4">

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">

        {/* Top Icon */}
        <div className="flex justify-center">

          <Link to="/" className="bg-blue-500 p-4 rounded-full hover:bg-blue-800">

            <Shield className="w-7 h-7 text-white" />

          </Link>

        </div>


        {/* Heading */}
        <h1 className="text-center text-2xl font-bold mt-5">

          Brandly

        </h1>

        <p className="text-center text-gray-500 mt-1">

          Sign in to your account

        </p>


        {/* Form */}
        <form onSubmit={handleLogin} className="mt-6 space-y-5">

          {/* Email */}
          <div>

            <label className="font-medium">

              Email <span className="text-red-500">*</span>

            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}

              className="w-full mt-2 px-4 py-3 rounded-lg border
  focus:outline-none
  focus:ring-2
  focus:ring-blue-500
  focus:border-blue-500
  transition"
            />

          </div>


          {/* Password */}
          <div>

            <label className="font-medium">

              Password <span className="text-red-500">*</span>

            </label>

            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}

              className="w-full mt-2 px-4 py-3 rounded-lg border
  focus:outline-none
  focus:ring-2
  focus:ring-blue-500
  focus:border-blue-500
  transition"
            />

          </div>


          {/* Remember + Forgot */}
          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2 text-gray-600">

              <input type="checkbox" />

              Remember me

            </label>


            <NavLink to="/ForgotPassword"
              type="button"
              className="text-blue-600 hover:underline"
            >

              Forgot password?

            </NavLink>

          </div>


          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg text-white font-semibold
  bg-gradient-to-r
  from-blue-500
  to-blue-600
  hover:opacity-90
  transition"
          >
            Sign In
          </button>


        </form>

        {/* Bottom */}
        <p className="text-center text-gray-500 mt-6">

          Don't have an account?

          <NavLink to="/JoinNowPage" className="text-blue-600 ml-2 cursor-pointer hover:underline">

            Sign up

          </NavLink>

        </p>

      </div>

    </div>

  );
}

export default LoginPage;
