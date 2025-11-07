import moment from "moment";
import React from "react";
import { FcShipped } from "react-icons/fc";
import { useSelector } from "react-redux";
import { PaginationOutgoingList } from "../helpers/PaginationOutgoingList";
import { FaCalendarAlt, FaInfoCircle, FaMoneyBillWave, FaUser } from "react-icons/fa";

export const OutgoingTransactions = () => {
  const { account } = useSelector((state) => state.userAccount);
  const outgoing = account?.out || [];

  const outgoingTransaction = (transaction) => {
    return (
      <li
        key={transaction._id}
        className="min-h-[160px] my-4 flex flex-col md:flex-row md:justify-between items-start md:items-center flex-wrap bg-gradient-to-r from-blue-100 to-blue-200 p-5 border-l-4 border-blue-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        <p className="flex items-center w-full md:w-1/3 mb-2 md:mb-0">
          <FaCalendarAlt className="mr-2 text-blue-800" />
          <span className="font-semibold text-gray-700">Date:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-orange-600 text-white rounded-lg font-medium">
            {moment(transaction.createdAt).format("DD-MM-YYYY")}
          </span>
        </p>

        <p className="flex items-center w-full md:w-1/3 mb-2 md:mb-0">
          <FaUser className="mr-2 text-blue-800" />
          <span className="font-semibold text-gray-700">To:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-blue-600 text-white rounded-lg font-medium">
            {transaction.to}
          </span>
        </p>

        <p className="flex items-center w-full md:w-1/3">
          <FaMoneyBillWave className="mr-2 text-green-700" />
          <span className="font-semibold text-gray-700">Amount:</span>
          <span className="ml-auto md:ml-2 px-3 py-1 bg-green-500 text-white rounded-lg font-medium">
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
            }).format(transaction.balance_transfered)}
          </span>
        </p>
      </li>
    );
  };

  if (!outgoing.length)
    return (
      <div className="max-w-2xl w-full mx-auto my-8 flex flex-col gap-4 items-center justify-center bg-pink-100 p-6 border-2 border-pink-800 rounded-xl shadow-md">
        <FaInfoCircle className="text-yellow-500 animate-bounce" size={60} />
        <p className="text-gray-800 text-lg font-semibold text-center">
          You have not sent any transactions yet
        </p>
      </div>
    );

  return (
    <div className="max-w-5xl w-full mx-auto my-6">
      <h3 className="flex justify-center items-center text-3xl font-bold px-4 py-5 mb-8 bg-gradient-to-r from-blue-200 to-blue-300 border-b-4 border-blue-800 rounded-xl shadow-lg">
        <FcShipped className="mr-3" size={50} />
        Outgoing Transactions
      </h3>

      <PaginationOutgoingList
        outgoingTransactions={outgoing.slice(0).reverse()}
        outgoingTransaction={outgoingTransaction}
        rowsPerPage={10}
      />
    </div>
  );
};
