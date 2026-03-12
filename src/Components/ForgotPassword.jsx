import { Shield } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function ForgotPassword() {

    return (

        <div className="min-h-screen bg-slate-200 flex items-center justify-center px-4">

            {/* CARD */}

            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">


                {/* ICON */}

                <div className="flex justify-center mb-4">

                    <div className="bg-blue-500 p-4 rounded-full">

                        <Shield className="w-7 h-7 text-white" />

                    </div>

                </div>


                {/* TITLE */}

                <h2 className="text-center text-2xl font-semibold text-gray-900">

                    Forgot Password

                </h2>


                {/* DESCRIPTION */}

                <p className="text-center text-gray-500 text-sm mt-2">

                    Enter your email address and we'll send you an OTP to
                    reset your password.

                </p>



                {/* FORM */}

                <form className="mt-6 space-y-5">


                    {/* EMAIL */}

                    <div>

                        <label className="text-sm font-medium text-gray-700">

                            Email Address <span className="text-red-500">*</span>

                        </label>

                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="mt-1 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                        />

                    </div>



                    {/* BUTTON */}

                    <button

                        type="submit"

                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-lg font-semibold transition"

                    >

                        Send OTP

                    </button>

                </form>



                {/* BACK TO LOGIN */}

                <div className="flex justify-center mt-6">

                    <NavLink
                        to="/LoginPage"
                        className="flex items-center gap-2 text-blue-500 text-sm font-medium hover:underline"
                    >

                        <ArrowLeft size={16} />

                        Back to Login

                    </NavLink>

                </div>

            </div>

        </div>

    );

}