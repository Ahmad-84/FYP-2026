import React from "react";
import {
  Search,
  Target,
  TrendingUp,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";

export default function FeaturesDropdown() {

  return (

    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[340px] bg-white rounded-2xl shadow-xl border border-gray-200 p-4">

      <DropdownItem
        icon={<Search className="text-blue-600" />}
        title="Find Perfect Matches"
      />

      <DropdownItem
        icon={<Target className="text-blue-600" />}
        title="Campaign Management"
      />

      <DropdownItem
        icon={<TrendingUp className="text-blue-600" />}
        title="Real-time Analytics"
      />

      <DropdownItem
        icon={<BadgeCheck className="text-blue-600" />}
        title="Verified Profiles"
      />


      {/* Divider */}
      <div className="border-t border-gray-200 my-3"></div>


      {/* Footer Link */}

      <button className="w-full flex items-center justify-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition">

        View All Features

        <ChevronRight size={18} />

      </button>

    </div>

  );
}



function DropdownItem({ icon, title }) {

  return (

    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition">

      {/* ICON */}
      <div className="p-2 rounded-lg bg-gray-100">
        {icon}
      </div>

      {/* TEXT */}
      <p className="font-semibold text-gray-900">

        {title}

      </p>

    </div>

  );

}