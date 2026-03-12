import React from "react";
import { Gift, BadgeCheck, UserRoundPlus } from "lucide-react";

export default function InfluencerDropdown() {

  return (

    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[360px] bg-white rounded-2xl shadow-xl border border-gray-200 p-4">

      <DropdownItem
        icon={<Gift className="text-blue-600" />}
        title="Find Opportunities"
        desc="Browse brand collaborations"
      />

      <DropdownItem
        icon={<BadgeCheck className="text-blue-600" />}
        title="Get Verified"
        desc="Build your credibility"
      />

      <DropdownItem
        icon={<UserRoundPlus className="text-blue-600" />}
        title="Grow Your Brand"
        desc="Expand your reach"
      />

    </div>

  );
}



function DropdownItem({ icon, title, desc }) {

  return (

    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition">

      {/* ICON BOX */}
      <div className="bg-gray-100 p-3 rounded-xl">
        {icon}
      </div>

      {/* TEXT */}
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