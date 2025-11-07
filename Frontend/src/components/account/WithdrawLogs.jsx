import moment from "moment";
import React from "react";
import { FcBullish } from "react-icons/fc";
import { useSelector } from "react-redux";
import { PaginationWithdrawList } from "../helpers/PaginationWithdrawList";
import { FaCalendarAlt, FaInfoCircle, FaMoneyBillWave } from "react-icons/fa";

export const WithdrawLogs = () => {
  const { account } = useSelector((state) => state.userAccount);
  const withdrawLogs = account.withdraw_logs;

  const withdrawLog = (log) => {
    return (
      <li
        key={log._id}
        className="min-h-[150px] my-4 flex flex-col gap-3 items-center justify-center flex-wrap
                   bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100
                   p-5 border-l-4 border-r-4 border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
      >
        <p className="w-full flex items-center md:justify-center text-gray-800 font-medium">
          <FaCalendarAlt className="inline-block mr-2 text-blue-700" />
          Date:
          <span className="ml-auto md:mx-2 px-3 py-1 bg-blue-500 rounded text-white font-semibold">
            {moment(log.createdAt).format("DD-MM-YYYY")}
          </span>
        </p>

        <p className="w-full flex items-center md:justify-center text-gray-800 font-medium">
          <FaMoneyBillWave className="inline-block mr-2 text-green-700" />
          Amount:
          <span className="ml-auto md:mx-2 px-3 py-1 bg-green-500 rounded text-white font-semibold">
            {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(log.withdrawed_amount)}
          </span>
        </p>
      </li>
    );
  };

  if (!withdrawLogs || withdrawLogs.length === 0)
    return (
      <div className="max-w-3xl w-full mx-auto my-6 flex flex-col gap-4 items-center justify-center
                      bg-pink-100 p-6 border-2 border-pink-600 rounded-xl shadow-md">
        <FaInfoCircle className="text-pink-500" size={60} />
        <p className="text-gray-800 text-lg font-semibold text-center">
          There are no Withdraw Logs yet!
        </p>
      </div>
    );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      <h3 className="flex justify-center items-center text-2xl font-bold text-gray-800 px-4 py-5 mb-8
                     bg-gradient-to-r from-blue-300 via-blue-400 to-blue-300
                     border-b-4 border-blue-700 rounded-xl shadow-md">
        <FcBullish className="mr-3" size={45} />
        Withdraw Logs
      </h3>

      <PaginationWithdrawList
        withdrawLogs={withdrawLogs.slice(0).reverse()}
        withdrawLog={withdrawLog}
        rowsPerPage={10}
      />
    </div>
  );
};
