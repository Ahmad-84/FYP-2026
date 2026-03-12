import React from "react";
import { TrendingUp, BarChart3, PieChart, Activity, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AnalyticsPage() {
  return (
    <div className="w-full bg-white text-gray-900">

      {/* HERO SECTION */}
      <section className="bg-amber-100 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <Link to="/" className="bg-amber-500 p-4 rounded-xl text-white hover:bg-amber-700">
              <TrendingUp size={28} />
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold">
            Real-time Analytics & Insights
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Make data-driven decisions with comprehensive analytics.
            Track performance, measure ROI, and optimize your influencer
            marketing strategy with actionable insights.
          </p>

          <Link to="/JoinNowPage" className="mt-8 inline-flex items-center gap-2 bg-blue-600 text-white border border-transparent px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 hover:border-white transition-all duration-300">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ANALYTICS IMAGE + STATS */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="analytics"
            className="rounded-2xl shadow-lg w-full object-cover"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
            {[
              { title: "Total Reach", value: "2.5M+", change: "+24%" },
              { title: "Engagement Rate", value: "4.8%", change: "+12%" },
              { title: "Conversions", value: "12.5K", change: "+18%" },
              { title: "ROI", value: "380%", change: "+32%" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white shadow rounded-xl p-6 hover:outline hover:outline-2 hover:outline-amber-500 transition"
              >
                <p className="text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                <p className="text-green-600 text-sm mt-1">
                  {stat.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POWERFUL ANALYTICS TOOLS */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Powerful Analytics Tools</h2>

          <p className="text-gray-600 mt-4">
            Get complete visibility into your campaign performance with
            our comprehensive analytics suite.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {[
              {
                icon: <BarChart3 />,
                title: "Campaign Performance",
                desc: "Track reach, impressions, engagement rates, and conversions.",
              },
              {
                icon: <PieChart />,
                title: "Audience Analytics",
                desc: "Understand audience demographics and behaviors.",
              },
              {
                icon: <TrendingUp />,
                title: "Trend Analysis",
                desc: "Identify patterns and trends to maximize ROI.",
              },
              {
                icon: <Activity />,
                title: "Real-time Monitoring",
                desc: "Watch campaigns perform live with real-time updates.",
              },
            ].map((tool, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow p-8 text-left hover:outline hover:outline-2 hover:outline-amber-500 transition"
              >
                <div className="bg-amber-100 w-fit p-3 rounded-lg text-amber-600 mb-4">
                  {tool.icon}
                </div>

                <h3 className="text-xl font-semibold">{tool.title}</h3>
                <p className="text-gray-600 mt-2">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW ANALYTICS WORK */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold">How Analytics Work</h2>
          <p className="text-gray-600 mt-3">
            From setup to insights in five simple steps
          </p>

          <div className="mt-12 space-y-6">
            {[
              "Connect your campaign to start tracking",
              "Monitor real-time performance metrics",
              "Analyze audience insights and engagement",
              "Generate detailed reports for stakeholders",
              "Optimize based on data-driven recommendations",
            ].map((step, index) => (
              <div
                key={index}
                className="flex items-center gap-6 bg-white shadow rounded-xl p-6 hover:outline hover:outline-2 hover:outline-amber-500 transition"
              >
                <div className="bg-amber-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <p className="text-left">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-orange-500 text-white text-center py-20 px-6">
        <h2 className="text-3xl font-bold">
          Ready to Unlock Powerful Insights?
        </h2>

        <p className="mt-4 text-lg">
          Start tracking your campaign performance and make data-driven
          decisions today.
        </p>

        <Link to="/JoinNowPage" className="mt-8 bg-white text-orange-600 px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all duration-300">
          Get Started Free <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}