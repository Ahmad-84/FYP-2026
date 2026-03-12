import React from "react";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fashion Influencer",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Brandly has transformed how I collaborate with brands. The platform is intuitive and the opportunities are endless!",
    },
    {
      name: "Michael Chen",
      role: "Marketing Director at TechCorp",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Finding the right influencers has never been easier. Brandly saved us countless hours and delivered amazing results.",
    },
    {
      name: "Emma Davis",
      role: "Lifestyle Creator",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      review:
        "The best platform for managing collaborations. Professional, efficient, and genuinely cares about creators.",
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Loved by Creators & Brands
        </h2>
        <p className="mt-4 text-gray-600 text-base md:text-lg">
          Join thousands of satisfied users who are growing their business with Brandly.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between"
          >
            {/* Stars */}
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="text-yellow-500 fill-yellow-500"
                />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 leading-relaxed mb-6 italic">
              "{item.review}"
            </p>

            {/* User Info */}
            <div className="flex items-center gap-4 mt-auto">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-900">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
