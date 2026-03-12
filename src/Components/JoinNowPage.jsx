import React from "react";
import { ShieldCheck, Briefcase, Users } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const JoinNowPage = () => {
  return (
    <div className="min-h-screen w-full bg-slate-200 flex items-center justify-center px-4 py-12">

      {/* Card Container */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-8 sm:p-12">

        {/* Top Icon */}
        <div className="flex justify-center mb-6">
          <Link to="/" className="bg-blue-500 rounded-full p-5 hover:bg-blue-800">
            <ShieldCheck size={32} className="text-white" />
          </Link>
        </div>

        {/* Heading */}
        <h1 className="text-center text-2xl sm:text-3xl font-bold text-slate-900">
          Join BrandIn
        </h1>

        {/* Subtitle */}
        <p className="text-center text-slate-500 mt-2">
          Choose your account type to get started
        </p>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          {/* Brand Card */}
          <NavLink to="/BrandSignup" className="border border-gray-200 rounded-2xl p-8 text-center hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer">

            <div className="flex justify-center mb-5">
              <div className="bg-slate-100 p-6 rounded-full">
                <Briefcase
                  size={34}
                  className="text-blue-500"
                />
              </div>
            </div>

            <h3 className="font-semibold text-xl text-slate-900">
              I'm a Brand
            </h3>

            <p className="text-slate-500 mt-3">
              Find and collaborate with influencers to boost your brand
            </p>

          </NavLink>


          {/* Influencer Card */}
          <NavLink to="/InfluencerSignup" className="border border-gray-200 rounded-2xl p-8 text-center hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer">

            <div className="flex justify-center mb-5">
              <div className="bg-slate-100 p-6 rounded-full">
                <Users
                  size={34}
                  className="text-blue-500"
                />
              </div>
            </div>

            <h3 className="font-semibold text-xl text-slate-900" >
              I'm an Influencer
            </h3>

            <p className="text-slate-500 mt-3">
              Get discovered and work with amazing brands
            </p>

          </NavLink>

        </div>

        {/* Bottom Sign In */}
        <p className="text-center text-slate-500 mt-10">
          Already have an account?{" "}
          <NavLink to="/LoginPage" className="text-blue-600 font-medium cursor-pointer hover:underline hover:underline-offset-4">
            Sign in
          </NavLink>
        </p>

      </div>
    </div>
  );
};

export default JoinNowPage;
