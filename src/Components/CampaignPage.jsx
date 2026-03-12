import React from "react";
import { Target, ArrowRight, Calendar, Users, BarChart3, MessageSquare, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function CampaignPage() {
  const features = [
    {
      icon: Calendar,
      title: "Campaign Planning",
      desc: "Create detailed campaign briefs, set timelines, and define deliverables all in one place.",
    },
    {
      icon: Users,
      title: "Collaboration Hub",
      desc: "Communicate with influencers, share assets, and manage approvals seamlessly.",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      desc: "Monitor campaign milestones, deliverables, and track real-time progress.",
    },
    {
      icon: MessageSquare,
      title: "Built-in Messaging",
      desc: "Keep all campaign communications organized in one centralized inbox.",
    },
  ];

  const steps = [
    "Define your campaign goals and requirements",
    "Select influencers and send collaboration invites",
    "Share campaign briefs and creative assets",
    "Monitor progress and approve content submissions",
    "Track performance and measure campaign success",
  ];

  return (
    <div className="w-full text-gray-900">
      {/* HERO SECTION */}
      <section className="bg-emerald-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Link to="/" className="bg-emerald-500 p-4 rounded-xl hover:bg-emerald-700">
              <Target className="text-white" size={32} />
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Campaign Management Made Simple
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Streamline your influencer campaigns from start to finish. Create,
            manage, and track collaborations in one powerful dashboard designed
            for efficiency.
          </p>

          <Link to="/JoinNowPage" className="mt-8 inline-flex items-center gap-2 bg-blue-600 text-white border border-transparent px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 hover:border-white transition-all duration-300">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* IMAGE SHOWCASE */}
      <section className="bg-emerald-50 pb-20 px-6">
        <div className="max-w-5xl mx-auto relative">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
            alt="dashboard"
            className="rounded-2xl shadow-lg w-full object-cover"
          />

          <div className="absolute bottom-6 left-6 bg-white shadow-xl rounded-xl px-5 py-4 flex gap-4 items-center">
            <div className="bg-emerald-500 p-3 rounded-full">
              <Clock className="text-white" size={20} />
            </div>
            <div>
              <p className="font-semibold">3 Active Campaigns</p>
              <p className="text-sm text-gray-500">All on schedule</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need in One Place
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Manage every aspect of your influencer campaigns with intuitive
            tools designed for success.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="border rounded-2xl p-8 text-left hover:border-emerald-500 hover:shadow-md transition-all duration-30"
                >
                  <div className="bg-emerald-100 w-fit p-4 rounded-xl mb-5">
                    <Icon className="text-emerald-600" />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {f.title}
                  </h3>

                  <p className="text-gray-600">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            How Campaign Management Works
          </h2>

          <p className="text-gray-600 mb-12">
            Launch and manage successful campaigns in five simple steps.
          </p>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 px-6 py-5 flex items-center gap-6 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all duration-30"
              >
                <div className="bg-emerald-500 text-white w-10 h-10 flex items-center justify-center rounded-full font-semibold">
                  {i + 1}
                </div>
                <p className="text-left">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-emerald-600 py-20 px-6 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready to Streamline Your Campaigns?
          </h2>

          <p className="mb-8 text-emerald-100">
            Join thousands of brands managing successful influencer campaigns.
          </p>

          <Link to="/JoinNowPage" className="mt-8 bg-white text-emerald-600 px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all duration-300">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
