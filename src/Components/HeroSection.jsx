import React from "react";
import { ArrowRight, Star, Zap } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-gray-100 to-teal-100 flex items-center">

      <div className="w-full px-4 sm:px-6 lg:px-12 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE */}
          <div className="max-w-2xl text-left">

            {/* Trusted Badge */}
            <div className="inline-flex gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              Trusted by 10,000+ Creators & Brands
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-gray-900 leading-tight text-left">
              Connect Brands with <br className="hidden sm:block" /> <span className="block text-left">Influencers</span>
              <span className="block text-blue-600 mt-2 text-left">
                Seamlessly
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-xl text-left">
              The ultimate platform for authentic brand-influencer collaborations.
              Discover, connect, and grow your business with powerful tools and insights.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              <NavLink to="JoinNowPage" target="_blank" className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white border border-blue-600 px-6 py-3 rounded-xl font-medium shadow-lg hover:bg-white hover:text-blue-600 hover:border-blue-600 transition-all duration-300 w-full sm:w-auto">
                Start Free Today
                <ArrowRight className="w-4 h-4" />
              </NavLink>

              <NavLink to="/LoginPage" className="px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 w-full sm:w-auto">
                Sign In
              </NavLink>

            </div>

            {/* Rating Section */}
            <div className="mt-8 flex items-center gap-6 flex-wrap">

              {/* Avatars */}
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-blue-500 border-2 border-white"
                  />
                ))}
              </div>

              {/* Stars + Text */}
              <div>
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Rated 4.9/5 by users
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
                alt="Team collaborating"
                className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
