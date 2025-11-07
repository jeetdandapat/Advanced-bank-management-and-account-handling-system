import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AiFillCloseCircle, AiFillHome } from "react-icons/ai";
import { BsInfoCircleFill } from "react-icons/bs";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoLogIn } from "react-icons/io5";
import { MdReviews } from "react-icons/md";
import { Logo } from "../../../shared/Logo";

const navItems = ["Home", "About", "Reviews"];
const navIcons = [
  <AiFillHome size={25} className="mb-1 mr-1" />,
  <BsInfoCircleFill size={25} className="mb-1 mr-1" />,
  <MdReviews size={25} className="mr-1" />,
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [navbar, setNavbar] = useState(false);

  const navRef = useRef(null);
  const OpenBtnRef = useRef(null);

  // Scroll effect for navbar background
  useEffect(() => {
    const changeBackground = () => {
      setNavbar(window.scrollY > 100);
    };
    window.addEventListener("scroll", changeBackground);
    return () => window.removeEventListener("scroll", changeBackground);
  }, []);

  // Close mobile menu when click outside
  useEffect(() => {
    const closeNavbar = (e) => {
      if (
        !navRef?.current?.contains(e.target) &&
        !OpenBtnRef?.current?.contains(e.target) &&
        isOpen
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", closeNavbar);
    return () => document.removeEventListener("click", closeNavbar);
  }, [isOpen]);

  return (
    <>
      {/* Navbar */}
      <div
        className={`${
          navbar ? "bg-slate-900 shadow-lg" : "bg-transparent"
        } fixed z-50 top-0 w-full transition-all duration-300 ease-in-out`}
      >
        <nav className="max-w-[1800px] w-full mx-auto px-4 sm:px-10 md:px-12 py-3 flex justify-between items-center z-20">
          {/* Logo */}
          <div className="max-w-[200px]">
            <Logo bg={false} textSize="text-lg md:text-2xl lg:text-3xl" />
          </div>

          {/* Desktop nav links */}
          <div className="hidden lg:flex justify-center items-center gap-4 px-4 text-lg text-white">
            {navItems.map((navItem, index) => (
              <a
                key={navItem}
                href={`#${navItem}`}
                className="flex items-center gap-1 p-3 font-bold rounded-lg hover:text-yellow-400 hover:bg-white/10 transition-all duration-300"
              >
                {navIcons[index]}
                {navItem}
              </a>
            ))}
          </div>

          {/* Desktop buttons */}
          <div className="hidden lg:flex justify-end items-center gap-4">
            <Link
              to="/register"
              className="font-bold text-sm sm:text-base bg-yellow-400 text-blue-900 hover:bg-white hover:text-blue-900 px-4 py-2 rounded-lg border-2 border-yellow-400 transition-all duration-300 shadow"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="flex gap-1 items-center font-bold text-sm sm:text-base bg-blue-800 text-white hover:bg-white hover:text-blue-800 px-4 py-2 rounded-lg border-2 border-blue-800 transition-all duration-300 shadow"
            >
              <IoLogIn size={18} />
              Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            ref={OpenBtnRef}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden focus:outline-none border-2 border-transparent rounded hover:border-white"
          >
            <GiHamburgerMenu size={30} className="text-white" />
          </button>
        </nav>
      </div>

      {/* Mobile modal */}
      <div
        className={`fixed inset-0 z-[55] flex justify-center items-start pt-20 bg-black bg-opacity-70 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav
          ref={navRef}
          className={`w-4/5 max-w-xs bg-slate-900 text-white flex flex-col gap-6 p-6 rounded-xl shadow-lg transform transition-all duration-300 ${
            isOpen ? "translate-y-0 scale-100" : "translate-y-[100vh] scale-0"
          }`}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="ml-auto focus:outline-none"
          >
            <AiFillCloseCircle size={30} className="text-yellow-400" />
          </button>

          {navItems.map((navItem, index) => (
            <a
              key={navItem}
              href={`#${navItem}`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 p-3 font-semibold rounded-lg hover:bg-yellow-400 hover:text-blue-900 transition-all duration-300"
            >
              {navIcons[index]}
              {navItem}
            </a>
          ))}

          <div className="flex flex-col gap-4 mt-4">
            <Link
              to="/register"
              className="text-center font-bold text-white bg-yellow-400 hover:bg-white hover:text-blue-900 px-4 py-3 rounded-lg border-2 border-yellow-400 transition-all duration-300"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="flex justify-center items-center gap-1 font-bold text-white bg-blue-800 hover:bg-white hover:text-blue-800 px-4 py-3 rounded-lg border-2 border-blue-800 transition-all duration-300"
            >
              <IoLogIn size={18} />
              Login
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
