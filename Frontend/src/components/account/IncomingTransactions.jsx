import React from "react";
import { useSelector } from "react-redux";
import moment from "moment";
import { PaginationIncomingList } from "../helpers/PaginationIncomingList";
import { FcInTransit } from "react-icons/fc";
import {
  FaCalendarAlt,
  FaInfoCircle,
  FaMoneyBillWave,
  FaUser,
} from "react-icons/fa";

export const IncomingTransactions = () => {
  const { account } = useSelector((state) => state.userAccount);
  const incoming = account?.in || [];

  const incomingTransaction = (transaction) => {
    return (
      <li
        key={transaction._id}
        className="min-h-[160px] my-4 flex flex-col md:flex-row md:justify-between items-start md:items-center flex-wrap 
        bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 
        p-5 border-l-4 border-blue-700 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
      >
        <p className="flex items-center w-full md:w-1/3 mb-2 md:mb-0">
          <FaCalendarAlt className="mr-2 text-blue-800" />
          <span className="font-semibold text-gray-800">Date:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-orange-600 text-white rounded-lg font-medium shadow-sm">
            {moment(transaction.createdAt).format("DD-MM-YYYY")}
          </span>
        </p>

        <p className="flex items-center w-full md:w-1/3 mb-2 md:mb-0">
          <FaUser className="mr-2 text-blue-800" />
          <span className="font-semibold text-gray-800">From:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-blue-600 text-white rounded-lg font-medium shadow-sm">
            {transaction.from}
          </span>
        </p>

        <p className="flex items-center w-full md:w-1/3">
          <FaMoneyBillWave className="mr-2 text-blue-800" />
          <span className="font-semibold text-gray-800">Amount:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-green-600 text-white rounded-lg font-medium shadow-sm">
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
            }).format(transaction.balance_transfered)}
          </span>
        </p>
      </li>
    );
  };

  if (!incoming.length)
    return (
      <div className="max-w-2xl w-full mx-auto my-8 flex flex-col gap-4 items-center justify-center 
      bg-gradient-to-br from-blue-50 to-blue-200 p-6 border-2 border-blue-800 rounded-2xl shadow-lg">
        <FaInfoCircle className="text-yellow-500 animate-bounce" size={60} />
        <p className="text-gray-800 text-lg font-semibold text-center">
          You have not received any transactions yet
        </p>
      </div>
    );

  return (
    <div className="max-w-5xl w-full mx-auto my-6">
      <h3 className="flex justify-center items-center text-3xl font-bold px-4 py-5 mb-8 
      bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 
      border-b-4 border-blue-800 rounded-2xl shadow-lg text-white">
        <FcInTransit className="mr-3" size={50} />
        Incoming Transactions
      </h3>

      <PaginationIncomingList
        incomingTransactions={incoming.slice(0).reverse()}
        incomingTransaction={incomingTransaction}
        rowsPerPage={10}
      />
    </div>
  );
};
