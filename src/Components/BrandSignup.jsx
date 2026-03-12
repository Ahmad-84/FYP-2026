import { Briefcase } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function BrandSignup() {

  return (

    <div className="min-h-screen bg-slate-200 flex items-center justify-center px-4">

      {/* CARD */}

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        {/* ICON */}

        <div className="flex justify-center mb-4">

          <div className="bg-blue-500 p-4 rounded-full">

            <Briefcase className="text-white w-7 h-7" />

          </div>

        </div>


        {/* TITLE */}

        <h2 className="text-center text-2xl font-semibold text-gray-900">

          Sign up as Brand

        </h2>

        <p className="text-center text-blue-500 text-sm mt-1 cursor-pointer hover:underline">

          Change account type

        </p>



        {/* FORM */}

        <form className="mt-6 space-y-4">


          {/* BRAND NAME */}

          <div>

            <label className="text-sm font-medium text-gray-700">

              Brand Name <span className="text-red-500">*</span>

            </label>

            <input
              type="text"
              placeholder="Your Company"
              className="mt-1 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>



          {/* EMAIL */}

          <div>

            <label className="text-sm font-medium text-gray-700">

              Email <span className="text-red-500">*</span>

            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>



          {/* PASSWORD */}

          <div>

            <label className="text-sm font-medium text-gray-700">

              Password <span className="text-red-500">*</span>

            </label>

            <input
              type="password"
              placeholder="********"
              className="mt-1 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>



          {/* CONFIRM PASSWORD */}

          <div>

            <label className="text-sm font-medium text-gray-700">

              Confirm Password <span className="text-red-500">*</span>

            </label>

            <input
              type="password"
              placeholder="********"
              className="mt-1 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>



          {/* BUTTON */}

          <button

            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-lg font-semibold transition"

          >

            Create Account

          </button>


        </form>


        {/* FOOTER */}

        <p className="text-center text-sm text-gray-500 mt-5">

          Already have an account?{" "}

          <NavLink
            to="/LoginPage"
            className="text-blue-500 font-medium hover:underline"
          >

            Sign in

          </NavLink>

        </p>

      </div>

    </div>

  );

}