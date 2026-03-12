export default function StatsSection() {
  return (
    <section className="w-full bg-[#0b1b34] py-16">

      {/* Full width wrapper */}
      <div className="w-full px-6 sm:px-10 lg:px-20">

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">

          {/* Item 1 */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              10K+
            </h2>
            <p className="mt-2 text-gray-300">
              Active Influencers
            </p>
          </div>

          {/* Item 2 */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              5K+
            </h2>
            <p className="mt-2 text-gray-300">
              Trusted Brands
            </p>
          </div>

          {/* Item 3 */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              50K+
            </h2>
            <p className="mt-2 text-gray-300">
              Successful Campaigns
            </p>
          </div>

          {/* Item 4 */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              98%
            </h2>
            <p className="mt-2 text-gray-300">
              Satisfaction Rate
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
