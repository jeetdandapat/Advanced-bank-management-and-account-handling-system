import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="Home"
      className="relative w-full min-h-screen flex items-center justify-start overflow-hidden"
      style={{
        backgroundImage: `url('https://static.vecteezy.com/system/resources/previews/023/221/109/non_2x/banking-and-finance-concept-digital-connect-system-financial-and-banking-technology-with-integrated-circles-glowing-line-icons-and-on-blue-background-design-vector.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Left-aligned text overlay directly on background */}
      <div className="relative z-10 max-w-2xl mx-12 md:mx-16 flex flex-col items-start">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
          Welcome to{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-300">
            My Bank
          </span>
        </h1>

        <p className="text-white text-lg md:text-xl font-medium leading-relaxed mb-10 drop-shadow-lg max-w-md">
          Fast transactions, secure savings, global connectivity, and premium
          banking experience — all integrated beautifully with our platform.
        </p>

        <Link
          to="/register"
          className="inline-block px-12 py-4 text-lg font-bold rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 hover:from-white hover:to-white hover:text-blue-800 border-2 border-yellow-400 transition-all duration-300 shadow-xl"
        >
          Open an Account
        </Link>
      </div>
    </section>
  );
}
