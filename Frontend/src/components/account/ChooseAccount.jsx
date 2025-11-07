import React from "react";

export const ChooseAccount = ({ account, accounts, setPreferedAccount }) => {
  return (
    <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-4 p-4 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 my-4">
      {accounts && accounts.length > 0 && (
        <>
          <label className="w-full lg:w-auto bg-blue-50 text-blue-900 px-4 py-2 rounded-xl font-semibold text-left shadow-sm">
            Choose Account
          </label>
          <select
            value={account._id.toString()}
            onChange={(e) => setPreferedAccount(+e.target.value)}
            className="w-full lg:w-auto bg-white text-gray-900 px-4 py-2 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            {accounts.map((acc) => (
              <option key={acc} value={acc}>
                {acc}
              </option>
            ))}
          </select>
        </>
      )}
    </div>
  );
};
