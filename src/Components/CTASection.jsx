import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-20 px-6 md:px-12 lg:px-20">
      <div className="w-full text-center text-white">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto">
          Ready to Transform Your Collaborations?
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
          Join Brandly today and start building meaningful partnerships that drive real results.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

          {/* Primary Button */}
          <Link to="JoinNowPage" className="bg-white text-blue-600 px-8 py-4 rounded-lg inline-flex items-center gap-2 border border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all duration-300">
            Get Started Free
            <ArrowRight size={20} />
          </Link>

          {/* Secondary Button */}
          <Link to="LoginPage" className="px-8 py-4 rounded-xl border border-white text-white font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
            Sign In
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
