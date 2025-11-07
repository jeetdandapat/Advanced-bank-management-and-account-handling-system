import React from "react";
import { FaUniversity } from "react-icons/fa"; // bank-related icon

export const Logo = ({ textSize = null, bg = true }) => {
  return (
    <div
      className={`${
        bg && "bg-gradient-to-r from-blue-500 to-indigo-600 border-x-4 border-indigo-800 shadow-lg rounded-2xl"
      } w-full flex justify-center items-center p-3 select-none`}
    >
      <FaUniversity className="text-white drop-shadow-md mr-2" size={40} />
      <span
        className={`${
          textSize ? textSize : "text-3xl"
        } font-extrabold text-white tracking-wide`}
      >
        My<span className="text-yellow-300">Bank</span>
      </span>
    </div>
  );
};
