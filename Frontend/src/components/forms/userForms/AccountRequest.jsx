import React, { useState, useEffect } from "react";
import { FcElectroDevices } from "react-icons/fc";
import { RiSendPlaneFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import {
  accountRequest,
  resetUserStatus,
} from "../../../state/features/User/UserData/userSlice";
import { PaymentMethods } from "../../payment/PaymentMethods";
import FormButton from "../../shared/FormButton";
import MessagesContainer from "../../shared/MessagesContainer";
import { UseResetStatus } from "../../../hooks/UseResetStatus";

export const AccountRequest = () => {
  const [intitialBalance, setIntitialBalance] = useState(500);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { info, isError, isSuccess, isLoading, message } = useSelector(
    (state) => state.userData
  );
  const { user } = useSelector((state) => state.userAuth);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isError) setMsg(message);
    if (isSuccess) setMsg("Your Account Request Has Been Sent Successfully!");
  }, [isError, isSuccess, message]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const accountRequestData = {
      balance: intitialBalance,
      token: user.token,
      oldPassword: password,
      id: user.id,
    };
    dispatch(accountRequest(accountRequestData));
  };

  UseResetStatus(() => {
    return () => dispatch(resetUserStatus());
  });

  return (
    <div className="w-full min-h-screen px-4 py-6 bg-gray-100 flex flex-col items-center">

      {/* Header */}
      <h3 className="flex justify-center items-center text-2xl font-bold text-white
                     bg-gradient-to-r from-blue-400 to-blue-600 px-4 py-3 rounded-xl
                     shadow-md mb-6 w-full max-w-5xl text-center">
        <FcElectroDevices className="mr-2" size={50} />
        Send An Account Request
      </h3>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-5xl bg-white p-6 rounded-xl shadow-lg border border-blue-200"
      >
        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div className="flex flex-col">
            <label
              htmlFor="intitialBalance"
              className="mb-1 font-semibold text-gray-700 bg-blue-100 px-3 py-2 rounded-l shadow border-l-4 border-blue-500"
            >
              Enter Initial Balance
            </label>
            <input
              type="number"
              name="intitialBalance"
              id="intitialBalance"
              value={intitialBalance}
              onChange={(e) => setIntitialBalance(e.target.value)}
              min="500"
              required
              className="px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 transition"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="mb-1 font-semibold text-gray-700 bg-blue-100 px-3 py-2 rounded-l shadow border-l-4 border-blue-500"
            >
              Type your Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 transition"
            />
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-5">
          <PaymentMethods title="Add Initial Balance Via :-" />
        </div>

        {/* Messages */}
        {(isError || isSuccess) && (
          <div className="mb-5">
            <MessagesContainer msg={msg} isSuccess={isSuccess} isError={isError} />
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end">
          <FormButton
            text={{ default: "Send Request", loading: "Processing" }}
            isLoading={isLoading}
            icon={<RiSendPlaneFill className="ml-1" size={25} />}
            className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-all"
          />
        </div>
      </form>
    </div>
  );
};
