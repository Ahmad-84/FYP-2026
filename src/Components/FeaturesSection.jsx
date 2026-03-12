import { Search, Target, TrendingUp, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturesSection() {
  return (
    <section className="w-full bg-gray-50 py-20">

      {/* Full width wrapper */}
      <div className="w-full px-6 sm:px-10 lg:px-20">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto hover:text-blue-600 transition duration-300">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Powerful features designed to make influencer marketing simple,
            effective, and measurable.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition hover:border-blue-600 group">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-6">
              <Search size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Find Perfect Matches
            </h3>
            <p className="mt-3 text-gray-600">
              Advanced search filters to discover influencers that align
              with your brand values and target audience.
            </p>
            <Link to="/FindMatchesPage" className="flex items-center mt-5 bg-white text-blue-600 transition-all duration-300 hover:cursor-pointer">
              Learn more <ArrowRight className="w-4 h-4 ml-1 relative top-[2px] transition-transform duration-300 group-hover:translate-x-1" size={20} />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition hover:border-blue-600 group">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-100 text-green-600 mb-6">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Campaign Management
            </h3>
            <p className="mt-3 text-gray-600">
              Streamlined tools to create, manage, and track your influencer
              campaigns all in one place.
            </p>
            <Link to="/CampaignPage" className="flex items-center mt-5 bg-white text-blue-600 transition-all duration-300 hover:cursor-pointer">
              Learn more <ArrowRight className="w-4 h-4 ml-1 relative top-[2px] transition-transform duration-300 group-hover:translate-x-1" size={20} />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition hover:border-blue-600 group">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 mb-6">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Real-time Analytics
            </h3>
            <p className="mt-3 text-gray-600">
              Monitor campaign performance with comprehensive analytics
              and detailed reporting dashboards.
            </p>
            <Link to="/AnalyticsPage" className="flex items-center mt-5 bg-white text-blue-600 transition-all duration-300 hover:cursor-pointer">
              Learn more <ArrowRight className="w-4 h-4 ml-1 relative top-[2px] transition-transform duration-300 group-hover:translate-x-1" size={20} />
            </Link>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition hover:border-blue-600 group">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-100 text-purple-600 mb-6">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Verified Profiles
            </h3>
            <p className="mt-3 text-gray-600">
              Work with confidence knowing all influencers are verified
              and authenticated by our team.
            </p>
            <Link to="/VerifiedProfilesPage" className="flex items-center mt-5 bg-white text-blue-600 transition-all duration-300 hover:cursor-pointer">
              Learn more <ArrowRight className="w-4 h-4 ml-1 relative top-[2px] transition-transform duration-300 group-hover:translate-x-1" size={20} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
