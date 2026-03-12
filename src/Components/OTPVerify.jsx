
import { Shield, ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { NavLink } from "react-router-dom";

export default function OTPVerify() {

  // OTP input refs
  const inputs = useRef([]);

  // Auto move focus
  const handleChange = (e, index) => {

    const value = e.target.value;

    if (value.length === 1 && index < 5) {

      inputs.current[index + 1].focus();

    }

  };

  // Backspace move focus back
  const handleKeyDown = (e, index) => {

    if (e.key === "Backspace" && !e.target.value && index > 0) {

      inputs.current[index - 1].focus();

    }

  };

  return (

    <div className="min-h-screen bg-slate-200 flex items-center justify-center px-4">

      {/* CARD */}

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">


        {/* ICON */}

        <div className="flex justify-center mb-4">

          <div className="bg-blue-500 p-4 rounded-full">

            <Shield className="text-white w-7 h-7" />

          </div>

        </div>


        {/* TITLE */}

        <h2 className="text-center text-2xl font-semibold">

          Verify OTP

        </h2>


        {/* DESCRIPTION */}

        <p className="text-center text-gray-500 text-sm mt-2">

          We've sent a 6-digit code to your email.

        </p>


        {/* EXPIRY */}

        <div className="flex justify-center mt-3">

          <span className="bg-orange-100 text-orange-500 text-sm px-4 py-1 rounded-lg">

            OTP will expire in 10 minutes

          </span>

        </div>



        {/* ENTER CODE */}

        <p className="text-center mt-6 font-medium">

          Enter 6-digit code

        </p>



        {/* OTP INPUTS */}

        <div className="flex justify-center gap-2 mt-4">

          {[...Array(6)].map((_, index) => (

            <input

              key={index}

              type="text"

              maxLength="1"

              ref={(el) => (inputs.current[index] = el)}

              onChange={(e) => handleChange(e, index)}

              onKeyDown={(e) => handleKeyDown(e, index)}

              className="w-12 h-12 text-center border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"

            />

          ))}

        </div>



        {/* AUTO FILL */}

        <div className="flex justify-center mt-4">

          <button className="bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full">

            Click to auto-fill: 123456

          </button>

        </div>



        {/* VERIFY BUTTON */}

        <button

          className="w-full mt-6 bg-blue-400 hover:bg-blue-500 text-white py-2.5 rounded-lg font-semibold transition"

        >

          Verify OTP

        </button>



        {/* RESEND */}

        <p className="text-center text-gray-500 text-sm mt-4">

          Didn't receive the code?

          <button className="text-blue-500 font-medium ml-1 hover:underline">

            Resend OTP

          </button>

        </p>



        {/* BACK */}

        <div className="flex justify-center mt-5">

          <NavLink

            to="/ForgotPassword"

            className="flex items-center gap-2 text-blue-500 text-sm font-medium hover:underline"

          >

            <ArrowLeft size={16} />

            Back to Forgot Password

          </NavLink>

        </div>

      </div>

    </div>

  );

}