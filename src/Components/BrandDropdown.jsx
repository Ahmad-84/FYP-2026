import React from "react";
import { Search, Target, TrendingUp } from "lucide-react";

export default function BrandDropdown() {
  return (
    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[360px] bg-white rounded-2xl shadow-xl border border-gray-200 p-4">

      <DropdownItem
        icon={<Search className="text-blue-600" />}
        title="Find Influencers"
        desc="Discover perfect matches"
      />

      <DropdownItem
        icon={<Target className="text-blue-600" />}
        title="Campaign Management"
        desc="Manage your campaigns"
      />

      <DropdownItem
        icon={<TrendingUp className="text-blue-600" />}
        title="Analytics"
        desc="Track performance"
      />

    </div>
  );
}


function DropdownItem({ icon, title, desc }) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition">

      <div className="bg-gray-100 p-3 rounded-xl">
        {icon}
      </div>

      <div>
        <p className="font-semibold text-gray-900">
          {title}
        </p>

        <p className="text-sm text-gray-500">
          {desc}
        </p>
      </div>

    </div>
  );
}