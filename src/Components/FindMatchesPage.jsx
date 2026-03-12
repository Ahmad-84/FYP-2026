import { Search, Filter, Users, Star, MapPin, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function FindMatchesPage() {
  return (
    <div className="bg-gray-50">

      {/*  HERO SECTION  */}

      <section className="text-center py-20 px-6">

        <div className="flex justify-center mb-6">

          <Link to="/" className="bg-blue-600 text-white p-5 rounded-xl hover:bg-blue-900">
            <Search size={34} />
          </Link>

        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Find Perfect Matches
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-lg">
          Discover the ideal influencers for your brand using our powerful
          search and filtering tools. Connect with creators who share your
          values and resonate with your audience.
        </p>

        <Link to="/JoinNowPage" className="mt-8 inline-flex items-center gap-2 bg-blue-600 text-white border border-transparent px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 hover:border-white transition-all duration-300">
          Get Started Free
          <ArrowRight size={18} />
        </Link>

      </section>


      {/* IMAGE SECTION  */}

      <section className="px-6 pb-20">

        <div className="max-w-6xl mx-auto relative">

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            alt="meeting"
            className="rounded-2xl shadow-lg w-full"
          />

          {/* Floating Card */}

          <div className="absolute bottom-6 right-6 bg-white shadow-xl rounded-xl p-5 flex gap-4">

            <CheckCircle
              className="text-green-500"
              size={28}
            />

            <div>

              <h4 className="font-semibold">
                156 Matches Found
              </h4>

              <p className="text-gray-500 text-sm">
                Based on your criteria
              </p>

            </div>

          </div>

        </div>

      </section>


      {/*  SMART SEARCH SECTION  */}

      <section className="py-20 px-6">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Smart Search, Better Results
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our intelligent matching system helps you find influencers who
            are the perfect fit for your campaigns.
          </p>

        </div>


        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {[
            {
              icon: <Filter />,
              title: "Advanced Filters",
              desc: "Search by niche, audience size, engagement rate, location, and more.",
            },
            {
              icon: <Users />,
              title: "Audience Insights",
              desc: "View detailed demographics and interests of each influencer.",
            },
            {
              icon: <Star />,
              title: "Performance Metrics",
              desc: "Compare influencers based on campaign performance.",
            },
            {
              icon: <MapPin />,
              title: "Location Targeting",
              desc: "Find influencers in specific cities and countries.",
            }

          ].map((card, index) => (

            <div
              key={index}
              className="cursor-pointer bg-white rounded-xl border hover:border-blue-500 transition p-8 hover:shadow-lg"
            >

              <div className="bg-blue-100 text-blue-600 w-fit p-3 rounded-lg mb-4">
                {card.icon}
              </div>

              <h3 className="font-semibold text-xl">
                {card.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {card.desc}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/*  HOW IT WORKS  */}

      <section className="bg-gray-100 py-20 px-6">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            How It Works
          </h2>

          <p className="text-gray-600 mt-3">
            Finding the right influencers is simple.
          </p>

        </div>


        <div className="max-w-4xl mx-auto space-y-6">

          {[
            "Set your campaign criteria and budget",
            "Use advanced filters to narrow candidates",
            "Review influencer profiles and insights",
            "Send collaboration requests to top picks"
          ].map((step, index) => (

            <div
              key={index}
              className="flex items-center gap-6 bg-white rounded-xl border p-6 hover:border-blue-500 transition"
            >

              <div className="bg-blue-600 text-white w-10 h-10 flex justify-center items-center rounded-full">

                {index + 1}

              </div>

              <p className="font-medium">

                {step}

              </p>

            </div>

          ))}

        </div>

      </section>



      {/*  CTA SECTION  */}

      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-20 px-6">

        <h2 className="text-4xl font-bold">

          Ready to Find Your Perfect Match?

        </h2>

        <p className="mt-4 text-lg">

          Start discovering influencers who can help grow your brand today.

        </p>


        <Link to="/JoinNowPage" className="mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all duration-300">
          Get Started Free
          <ArrowRight size={18} />

        </Link>

      </section>


    </div>
  );
}