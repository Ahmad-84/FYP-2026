import React from "react";
import { UserPlus, Search, Rocket } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Create Your Profile",
      description:
        "Sign up as a brand or influencer and complete your profile with your details and preferences.",
      icon: <UserPlus size={28} />,
    },
    {
      id: "02",
      title: "Connect & Discover",
      description:
        "Use powerful search tools to find the perfect collaboration partners for your goals.",
      icon: <Search size={28} />,
    },
    {
      id: "03",
      title: "Collaborate & Grow",
      description:
        "Launch campaigns, track progress, and build lasting partnerships that drive results.",
      icon: <Rocket size={28} />,
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          How It Works
        </h2>
        <p className="mt-4 text-gray-600 text-base md:text-lg">
          Get started in minutes and launch your first campaign today.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div
            key={step.id}
            className="relative bg-white rounded-2xl border border-transparent hover:border-blue-600 shadow-sm hover:shadow-xl transition-all duration-300 p-8 group"
          >
            {/* Background Step Number */}
            <span className="absolute top-6 right-6 text-6xl font-bold text-gray-100">
              {step.id}
            </span>

            {/* Icon */}
            <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-indigo-100 text-indigo-600 group-hover:scale-110 transition-transform duration-300">
              {step.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
