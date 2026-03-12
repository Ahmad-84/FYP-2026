import React from "react";
import { useState } from "react";
import { ShieldCheck, ChevronDown } from "lucide-react";
import BrandDropdown from "./BrandDropdown";
import InfluencerDropdown from "./InfluencerDropdown";
import FeaturesDropdown from "./FeaturesDropdown";
import ResourcesDropdown from "./ResourcesDropdown";
import { Link } from "react-router-dom";


export default function Navbar() {
  const [openBrands, setOpenBrands] = useState(false);
  const [openInfluencers, setOpenInfluencers] = useState(false);
  const [openFeatures, setOpenFeatures] = useState(false);
  const [openResources, setOpenResources] = useState(false);
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">

        {/* LOGO */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="p-2 rounded-lg bg-blue-50">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
          </div>

          <span className="text-xl font-semibold text-gray-900">
            Brandly
          </span>
        </div>

        {/* RIGHT SIDE (MENU + BUTTONS) */}
        <div className="ml-auto flex items-center gap-10">

          {/* MENU LINKS */}
          <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">

            {/* <button className="">
              For Brands
              <ChevronDown size={16} />
            </button> */}

            <div className="relative" onMouseEnter={() => setOpenBrands(true)} onMouseLeave={() => setOpenBrands(false)}>

              <button className="flex items-center gap-1 hover:text-gray-900 transition">

                For Brands

                <ChevronDown
                  size={16}
                  className={openBrands ? "rotate-180" : ""}
                />

              </button>

              {openBrands && <BrandDropdown />}

            </div>


            {/* <button className="flex items-center gap-1 hover:text-gray-900 transition">
              For Influencers
              <ChevronDown size={16} />
            </button> */}
            <div className="relative" onMouseEnter={() => setOpenInfluencers(true)} onMouseLeave={() => setOpenInfluencers(false)}>

              <button className="flex items-center gap-1 hover:text-black">

                For Influencers

                <ChevronDown
                  size={16}
                  className={`transition ${openInfluencers ? "rotate-180" : ""
                    }`}
                />

              </button>

              {openInfluencers && <InfluencerDropdown />}

            </div>

            {/* <button className="flex items-center gap-1 hover:text-gray-900 transition">
              Features
              <ChevronDown size={16} />
            </button> */}
            <div className="relative" onMouseEnter={() => setOpenFeatures(true)} onMouseLeave={() => setOpenFeatures(false)}>

              <button className="flex items-center gap-1 hover:text-black">

                Features

                <ChevronDown
                  size={16}
                  className={`transition ${openFeatures ? "rotate-180" : ""
                    }`}
                />

              </button>

              {openFeatures && <FeaturesDropdown />}

            </div>

            {/* <button className="flex items-center gap-1 hover:text-gray-900 transition">
              Resources
              <ChevronDown size={16} />
            </button> */}
            <div className="relative" onMouseEnter={() => setOpenResources(true)} onMouseLeave={() => setOpenResources(false)}>

              <button className="flex items-center gap-1 hover:text-black">

                Resources

                <ChevronDown
                  size={16}
                  className={`transition ${openResources ? "rotate-180" : ""
                    }`}
                />

              </button>

              {openResources && <ResourcesDropdown />}

            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex items-center gap-5">

            <Link to="./LoginPage" className="text-gray-600 font-medium hover:underline underline-offset-8 hover:text-blue-600">
              Log in
            </Link>

            <Link to="./JoinNowPage" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold border-2 border-blue-600 hover:bg-transparent hover:text-blue-600 transition-all duration-300 cursor-pointer w-full sm:w-auto">
              Join now
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
}