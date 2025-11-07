import React from "react";
import { FcKindle } from "react-icons/fc";
import { RiArrowRightLine } from "react-icons/ri";
import { Link } from "react-router-dom";

export default function ProfileInfo({ info }) {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start py-6">
      <div className="w-full max-w-5xl px-4 py-6
                      bg-gradient-to-b from-blue-100 to-white
                      rounded-xl shadow-lg border-t-4 border-b-4 border-blue-500
                      hover:shadow-xl transition-all duration-300">

        {/* Header */}
        <h3 className="flex justify-center items-center text-2xl font-bold text-gray-800 
                       bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500
                       shadow-md rounded-xl py-3 mb-6 text-white">
          <FcKindle className="mr-2 text-white bg-blue-200 p-1.5 rounded-full shadow-sm" size={35} />
          Client Information
        </h3>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { label: "First Name", value: info.name.split(" ").at(0) },
            { label: "Last Name", value: info.name.split(" ").at(-1) },
            { label: "Address", value: info.address },
            { label: "Email", value: info.email },
            { label: "Phone Number", value: `0${info.phone}` },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center px-4 py-2.5 bg-white
                         rounded-xl shadow hover:shadow-md
                         border-l-4 border-r-4 border-blue-500
                         transform hover:scale-102 transition-all duration-200"
            >
              <span className="font-semibold text-gray-700">{item.label}</span>
              <span
                className={`text-gray-800 ${item.label === "Email" ? "break-all hover:text-yellow-700 hover:underline hover:underline-offset-2" : ""}`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Update Button */}
        <div className="flex justify-end mt-6">
          <Link
            to={`/profile/${info.id}/update`}
            className="inline-flex font-semibold text-sm bg-blue-700 text-white
                       hover:bg-white hover:text-blue-700 hover:border hover:border-blue-700
                       px-3 py-2 items-center rounded-xl shadow-md transition-all duration-300"
          >
            Update Information
            <RiArrowRightLine className="ml-2" size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
