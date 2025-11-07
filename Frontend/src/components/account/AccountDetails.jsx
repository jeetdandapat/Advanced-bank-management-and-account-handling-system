import moment from "moment";
import React from "react";
import { FcRating } from "react-icons/fc";

export const AccountDetails = ({ account }) => {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);

  const accountItems = [
    { label: "Account ID", value: account._id },
    { label: "Created At", value: moment(account.createdAt).format("DD MMM YYYY") },
    { label: "Balance", value: formatCurrency(account.balance) },
    {
      label: "OutGoing Transactions",
      value:
        account.out.length > 0
          ? formatCurrency(account.out.reduce((total, log) => total + log.balance_transfered, 0))
          : formatCurrency(0),
    },
    {
      label: "Incoming Transactions",
      value:
        account.in.length > 0
          ? formatCurrency(account.in.reduce((total, log) => total + log.balance_transfered, 0))
          : formatCurrency(0),
    },
    {
      label: "Deposit Amount",
      value:
        account.deposit_logs.length > 0
          ? formatCurrency(account.deposit_logs.reduce((total, log) => total + log.depositted_amount, 0))
          : formatCurrency(0),
    },
    {
      label: "Withdrawal Amount",
      value:
        account.withdraw_logs.length > 0
          ? formatCurrency(account.withdraw_logs.reduce((total, log) => total + log.withdrawed_amount, 0))
          : formatCurrency(0),
    },
  ];

  return (
  <div className="max-w-6xl mx-auto flex flex-col gap-6 px-6 py-6 my-6
                bg-white rounded-xl shadow-md
                border-t-4 border-b-4 border-blue-500
                hover:shadow-xl transition-all duration-300">



      {/* Header */}
      <h3 className="flex items-center text-2xl font-bold text-gray-800 p-4 
                     bg-gradient-to-r from-blue-200 to-blue-300 rounded-xl shadow-md w-full">
        <FcRating className="mr-3 text-blue-700" size={28} />
        Account Details
      </h3>

      {/* Account Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {accountItems.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between items-center gap-2 p-4 
                       rounded-xl shadow-md hover:shadow-lg transition-all duration-200 w-full
                       bg-blue-50 border-l-4 border-r-4 border-blue-500 transform hover:scale-105"
          >
            <p className="text-gray-700 font-semibold text-left text-sm w-full">
              {item.label}
            </p>
            <span className="text-gray-900 font-medium text-sm text-center w-full">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
