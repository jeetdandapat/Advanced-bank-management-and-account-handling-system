import React from "react";
import { AiFillSetting } from "react-icons/ai";
import { BsFilePersonFill, BsGridFill } from "react-icons/bs";
import { RiLogoutBoxRFill } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { Link, useMatch } from "react-router-dom";
import { adminsLogoutRequets } from "../../state/features/Admin/AccountRequests/accountRequestsSlice";
import { adminLogout } from "../../state/features/Admin/Auth/adminAuthSlice";
import { ownerLogout } from "../../state/features/Admin/Owner/ownerSlice";
import { adminsLogout } from "../../state/features/Admin/UsersActions/usersSlice";

export const AdminNavLinks = ({ admin }) => {
  const dispatch = useDispatch();

  const adminNavData = [
    { title: "Dashboard", icon: BsGridFill, to: "/" },
    { title: "Profile", icon: BsFilePersonFill, to: `/admins/profile/${admin.id}` },
    { title: "Setting", icon: AiFillSetting, to: `/admins/profile/${admin.id}/update` },
    {
      title: "Logout",
      icon: RiLogoutBoxRFill,
      handleLogout: () => {
        dispatch(adminsLogout());
        dispatch(ownerLogout());
        dispatch(adminLogout());
        dispatch(adminsLogoutRequets());
      },
    },
  ];

  return (
    <>
      {adminNavData.map((link) => (
        <li
          key={link.title}
          className="flex w-full justify-between items-center mb-4 select-none"
        >
          {link.title === "Logout" ? (
            <button
              onClick={link.handleLogout}
              className="w-full flex items-center p-3 border-l-4 border-red-600 rounded-xl shadow-md bg-red-100 hover:bg-red-200 transition-all duration-200"
            >
              <link.icon className="text-red-700" size={24} />
              <span className="ml-3 text-sm font-semibold text-red-700 hover:text-red-600 hover:underline">
                {link.title}
              </span>
            </button>
          ) : (
            <Link
              to={link.to}
              className={`w-full flex items-center p-3 border-l-4 rounded-xl shadow-md bg-blue-100 hover:bg-blue-200 transition-all duration-200`}
            >
              <link.icon className="text-blue-700" size={24} />
              <span
                className={`ml-3 text-sm ${
                  useMatch(link.to)
                    ? "underline font-bold text-blue-900"
                    : "font-semibold text-blue-800 hover:text-blue-700"
                }`}
              >
                {link.title}
              </span>
            </Link>
          )}
        </li>
      ))}
    </>
  );
};
