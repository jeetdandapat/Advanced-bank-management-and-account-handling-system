import moment from "moment";
import React from "react";
import { FcSalesPerformance } from "react-icons/fc";
import { useSelector } from "react-redux";
import { PaginationDepositList } from "../helpers/PaginationDepositList";
import { FaCalendarAlt, FaMoneyBillWave, FaInfoCircle } from "react-icons/fa";

export const DepositLogs = () => {
  const { account } = useSelector((state) => state.userAccount);
  const depositLogs = account?.deposit_logs || [];

  // Deposit Log Item UI
  const depositLog = (log) => (
    <li
      key={log._id}
      className="min-h-[120px] my-3 flex flex-col md:flex-row md:justify-between items-center gap-2 p-4 bg-gradient-to-r from-blue-100 to-blue-200 
                 border-l-4 border-blue-600 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <p className="flex items-center gap-2 w-full md:w-auto">
        <FaCalendarAlt className="text-blue-700" />
        <span className="font-semibold text-gray-700">Date:</span>
        <span className="ml-1 md:ml-0 px-2 py-1 bg-blue-700 text-white rounded shadow-sm">
          {moment(log.createdAt).format("DD-MM-YYYY")}
        </span>
      </p>

      <p className="flex items-center gap-2 w-full md:w-auto">
        <FaMoneyBillWave className="text-green-700" />
        <span className="font-semibold text-gray-700">Amount:</span>
        <span className="ml-1 md:ml-0 px-2 py-1 bg-green-600 text-white rounded shadow-sm">
          {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
            log.depositted_amount
          )}
        </span>
      </p>
    </li>
  );

  if (depositLogs.length === 0)
    return (
      <div className="max-w-2xl w-full mx-auto my-6 flex flex-col items-center gap-4 p-6 bg-gradient-to-r from-pink-100 to-pink-200 border-2 border-pink-700 rounded-xl shadow-lg">
        <FaInfoCircle className="text-yellow-500" size={50} />
        <p className="text-gray-800 font-semibold text-center">
          No Deposit Logs available yet.
        </p>
      </div>
    );

  return (
    <div className="max-w-5xl w-full mx-auto">
      <h3 className="flex justify-center items-center text-2xl sm:text-3xl font-bold text-gray-800 px-4 py-4 mb-8 
                     bg-gradient-to-r from-blue-400 to-blue-600 border-b-4 border-blue-800 rounded-xl shadow-md">
        <FcSalesPerformance className="mr-2" size={45} />
        Deposit Logs
      </h3>

      <PaginationDepositList
        depositLogs={depositLogs.slice(0).reverse()}
        depositLog={depositLog}
        rowsPerPage={10}
      />
    </div>
  );
};
