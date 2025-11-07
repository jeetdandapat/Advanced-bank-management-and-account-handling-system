import React from "react";
import { ReactComponent as OnlineIcon } from "../../../../assets/icons/icon-online.svg";
import { ReactComponent as OnboardingIcon } from "../../../../assets/icons/icon-onboarding.svg";
import { ReactComponent as BudgetingIcon } from "../../../../assets/icons/icon-budgeting.svg";
import { ReactComponent as ApiIcon } from "../../../../assets/icons/icon-api.svg";

const motivationItems = [
  {
    icon: OnlineIcon,
    title: "Online Banking",
    subtitle:
      "Access your finances from anywhere in the world with modern web and mobile applications.",
  },
  {
    icon: BudgetingIcon,
    title: "Simple Budgeting",
    subtitle:
      "Track your spending easily and get notifications to stay within your budget limits.",
  },
  {
    icon: OnboardingIcon,
    title: "Fast Onboarding",
    subtitle:
      "Open your account in minutes online and start taking control of your finances instantly.",
  },
  {
    icon: ApiIcon,
    title: "Open API",
    subtitle:
      "Integrate your savings, investments, and pension in one place. Manage everything effortlessly.",
  },
];

export default function Motivation() {
  return (
    <section
      id="About"
      className="py-24 md:py-36 bg-[#0f172a]" // यहाँ पूरा section का background color वही रखा गया
    >
      <div className="max-w-[1800px] mx-auto px-4 sm:px-10 md:px-12 text-center lg:text-left">
        <h2 className="text-4xl md:text-5xl font-extrabold text-teal-400 mb-6">
          Discover the Top Reasons to Bank with{" "}
          <span className="text-yellow-400">My Bank</span>
        </h2>
        <p className="text-blue-100 text-lg md:text-xl mb-12 max-w-3xl mx-auto lg:mx-0">
          Experience modern banking with powerful tools, seamless integration, and premium service at your fingertips.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {motivationItems.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center lg:text-left bg-white/5 backdrop-blur-md rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 shadow-lg hover:shadow-2xl"
            >
              <div className="flex justify-center items-center w-20 h-20 mb-6 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 group-hover:from-yellow-400 group-hover:to-orange-500 transition-all duration-500 shadow-md">
                <item.icon className="w-12 h-12 text-white object-contain" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-teal-300 mb-3">{item.title}</h3>
              <p className="text-blue-100 text-sm md:text-base leading-relaxed">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
