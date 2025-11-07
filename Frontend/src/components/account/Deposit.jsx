import React, { useState, useEffect } from "react";
import { FcDonate } from "react-icons/fc";
import { HiReceiptRefund } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { deposit, resetAccountStatus } from "../../state/features/Account/accountSlice";
import { PaymentMethods } from "../payment/PaymentMethods";
import FormButton from "../shared/FormButton";
import MessagesContainer from "../shared/MessagesContainer";
import { UseResetStatus } from "../../hooks/UseResetStatus";

export const Deposit = () => {
  const [depositAmount, setDepositAmount] = useState(100);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { account, isError, isSuccess, isLoading, message } = useSelector(
    (state) => state.userAccount
  );
  const { user } = useSelector((state) => state.userAuth);

  const dispatch = useDispatch();
  const accountId = useLocation().pathname.split("/").at(-1);

  useEffect(() => {
    if (isError) setMsg(message);
    if (isSuccess) {
      setMsg(
        `You Have Deposited ${new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
        }).format(depositAmount)} Successfully!`
      );
    }
  }, [isError, isSuccess, message, depositAmount]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("");

    const depositData = {
      accountId,
      depositAmount,
      token: user.token,
      oldPassword: password,
      id: user.id,
    };
    dispatch(deposit(depositData));
  };

  UseResetStatus(() => () => dispatch(resetAccountStatus()));

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start py-6">
      <div className="w-full max-w-6xl px-6 py-6
                      bg-white rounded-xl shadow-md
                      border-t-4 border-b-4 border-blue-500
                      hover:shadow-xl transition-all duration-300">

        {/* Header */}
        <h3 className="flex justify-center items-center text-2xl font-bold text-gray-800 p-4 
                       bg-gradient-to-r from-blue-200 to-blue-300 rounded-xl shadow-md w-full mb-6">
          <FcDonate className="mr-3 text-blue-700" size={28} />
          Deposit Money
        </h3>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Deposit Amount */}
          <div className="flex flex-col justify-between gap-2 p-4
                          rounded-xl shadow-md hover:shadow-lg transition-all duration-200
                          bg-blue-50 border-l-4 border-r-4 border-blue-500 transform hover:scale-105">
            <label className="text-gray-700 font-semibold text-left w-full" htmlFor="depositAmount">
              Deposit Amount
            </label>
            <input
              type="number"
              name="depositAmount"
              id="depositAmount"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              min="100"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col justify-between gap-2 p-4
                          rounded-xl shadow-md hover:shadow-lg transition-all duration-200
                          bg-blue-50 border-l-4 border-r-4 border-blue-500 transform hover:scale-105">
            <label className="text-gray-700 font-semibold text-left w-full" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Payment Methods */}
          <div className="sm:col-span-2 p-4 rounded-xl shadow-md hover:shadow-lg
                          bg-blue-50 border-l-4 border-r-4 border-blue-500 transform hover:scale-105 transition-all duration-200">
            <PaymentMethods title="Deposit Methods" />
          </div>

          {/* Messages */}
          {(isError || isSuccess) && (
            <div className="sm:col-span-2 p-4 rounded-xl shadow-md hover:shadow-lg
                            bg-blue-50 border-l-4 border-r-4 border-blue-500 transform hover:scale-105 transition-all duration-200">
              <MessagesContainer msg={msg} isSuccess={isSuccess} isError={isError} />
            </div>
          )}

          {/* Submit Button */}
          <div className="sm:col-span-2 flex justify-end mt-2">
            <FormButton
              text={{ default: "Deposit", loading: "Processing" }}
              isLoading={isLoading}
              icon={<HiReceiptRefund className="ml-2" size={25} />}
            />
          </div>

        </form>
      </div>
    </div>
  );
};
