import React from "react";
import {
  BookOpen,
  HelpCircle,
  FileText,
  Users,
  Shield,
  MessageCircleQuestion,
} from "lucide-react";

export default function ResourcesDropdown() {

  return (

    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[300px] bg-white rounded-2xl shadow-xl border border-gray-200 p-4">

      <DropdownItem
        icon={<BookOpen className="text-gray-500" />}
        title="Blog"
      />

      <DropdownItem
        icon={<HelpCircle className="text-gray-500" />}
        title="Help Center"
      />

      <DropdownItem
        icon={<FileText className="text-gray-500" />}
        title="Case Studies"
      />

      <DropdownItem
        icon={<Users className="text-gray-500" />}
        title="About Us"
      />

      <DropdownItem
        icon={<Shield className="text-gray-500" />}
        title="Privacy Policy"
      />

      <DropdownItem
        icon={<MessageCircleQuestion className="text-gray-500" />}
        title="Contact Us"
      />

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