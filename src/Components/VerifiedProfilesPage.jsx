import React from "react";
import { ShieldCheck, CheckCircle2, UserCheck, Award, FileText, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function VerifiedProfilesPage() {
  return (
    <div className="w-full font-sans text-gray-900">
      {/* HERO SECTION */}
      <section className="bg-purple-50 py-20 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <Link to="/" className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-purple-500 text-white mb-6 hover:bg-purple-800">
            <ShieldCheck size={28} />
          </Link>

          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Verified Profiles You Can Trust
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Work with confidence knowing every influencer is verified and
            authenticated through our professional review process.
          </p>

          <Link to="/JoinNowPage" className="mt-8 inline-flex items-center gap-2 bg-blue-600 text-white border border-transparent px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 hover:border-white transition-all duration-300">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-14 max-w-5xl mx-auto px-6 relative">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="team"
            className="rounded-2xl shadow-lg w-full object-cover"
          />

          <div className="absolute bottom-6 right-6 bg-white rounded-xl shadow-lg px-6 py-4 flex gap-3 items-center">
            <CheckCircle2 className="text-purple-600" />
            <div>
              <p className="font-semibold">100% Verified</p>
              <p className="text-sm text-gray-500">Trusted influencers</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-3">
            Comprehensive Verification Process
          </h2>
          <p className="text-gray-600 mb-12">
            Multi‑step checks ensure authentic professional creators.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <UserCheck />,
                title: "Identity Verification",
                desc: "All influencers undergo identity verification.",
              },
              {
                icon: <Award />,
                title: "Quality Standards",
                desc: "Strict quality benchmarks maintained.",
              },
              {
                icon: <FileText />,
                title: "Portfolio Review",
                desc: "Past work validated for performance.",
              },
              {
                icon: <Lock />,
                title: "Secure Platform",
                desc: "Enterprise‑grade protection for data.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow p-8 text-left hover:shadow-lg hover:outline hover:outline-2 hover:outline-purple-500 transition"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-100 text-purple-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-xl mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Our Verification Process
            </h2>
            <p className="text-gray-600 mb-8">
              Every influencer goes through five rigorous steps.
            </p>

            {[
              "Submit profile application",
              "Identity verification review",
              "Social account authentication",
              "Portfolio quality assessment",
              "Profile approved badge awarded",
            ].map((step, index) => (
              <div key={index} className="flex items-start gap-4 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center">
                  {index + 1}
                </div>
                <p>{step}</p>
              </div>
            ))}
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-6">
              Why Verification Matters
            </h3>

            {[
              "Work with trusted creators",
              "Reduce fake follower risks",
              "Access performance history",
              "Professional partnerships",
              "Secure transactions",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="text-purple-600" size={20} />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Work with Verified Influencers?
          </h2>
          <p className="mb-8 opacity-90">
            Join now and collaborate with trusted creators today.
          </p>

          <Link to="/JoinNowPage" className="mt-8 bg-white text-purple-600 px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all duration-300">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
