import React, { useState, useEffect } from "react";
import { FcCurrencyExchange } from "react-icons/fc";
import { TiUserAdd } from "react-icons/ti";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { register } from "../../../state/features/User/Auth/authSlice";
import FormButton from "../../shared/FormButton";
import { Logo } from "../../shared/Logo";
import MessagesContainer from "../../shared/MessagesContainer";
import { InputsValidator } from "../helpers/InputsValidator";

export default function Register() {
  const [formInputs, setFormInputs] = useState({
    firstName: "",
    lastName: "",
    password: "",
    repeatPassword: "",
    email: "",
    phone: "",
    address: "",
    postCode: "",
    msg: "",
  });

  const { postCode, email, password, phone, address, lastName, firstName, repeatPassword, msg } = formInputs;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isError, isSuccess, isLoading, message } = useSelector(
    (state) => state.userAuth
  );

  useEffect(() => {
    if (isError) {
      setFormInputs({ ...formInputs, msg: message });
    }

    if (user || isSuccess) {
      setFormInputs({ ...formInputs, msg: "Registered Successfully" });
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    }
  }, [user, isError, isSuccess, message]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormInputs({ ...formInputs, msg: "" });

    if (password !== repeatPassword) {
      setFormInputs({ ...formInputs, msg: "Password does not match" });
      return;
    }

    const userData = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: phone.trim(),
      postal: postCode.trim(),
      addresse: address.trim(),
      password,
    };

    dispatch(register(userData));
  };

  return (
    <div className="block p-6 rounded shadow-lg shadow-black/20 bg-slate-50 w-full mx-auto max-w-3xl">
      <Logo />
      <h3 className="flex justify-center items-center text-2xl text-blue-800 font-bold text-center p-2 my-4 rounded shadow bg-blue-200 border-x-4 border-blue-800 select-none">
        <FcCurrencyExchange className="mr-1" size={45} />
        <span>Register</span>
      </h3>

      <form className="mt-10" onSubmit={handleSubmit}>
        {/* First Name */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            First name
          </label>
          <input
            type="text"
            name="first_name"
            value={firstName}
            onChange={(e) => setFormInputs({ ...formInputs, firstName: e.target.value })}
            placeholder="Type Your First Name"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {/* Last Name */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Last name
          </label>
          <input
            type="text"
            name="last_name"
            value={lastName}
            onChange={(e) => setFormInputs({ ...formInputs, lastName: e.target.value })}
            placeholder="Type Your Last Name"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        <InputsValidator nameInput={`${firstName} ${lastName}`} />

        {/* Email */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Email address
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setFormInputs({ ...formInputs, email: e.target.value })}
            placeholder="Type Your Email Address"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {/* Address */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Full Address
          </label>
          <input
            type="text"
            name="address"
            value={address}
            onChange={(e) => setFormInputs({ ...formInputs, address: e.target.value })}
            placeholder="Type Your Home Address"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {/* Password */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setFormInputs({ ...formInputs, password: e.target.value })}
            placeholder="Type A Strong Password"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {/* Repeat Password */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Confirm password
          </label>
          <input
            type="password"
            name="repeat_password"
            value={repeatPassword}
            onChange={(e) => setFormInputs({ ...formInputs, repeatPassword: e.target.value })}
            placeholder="Repeat Password"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        <InputsValidator passwordInput={password} />

        {/* Phone Number (India) */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setFormInputs({ ...formInputs, phone: e.target.value })}
            placeholder="+91 9876543210"
            pattern="[0-9]{10}"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {/* Postal Code */}
        <div className="relative z-0 w-full mb-6">
          <label className="w-full inline-block font-semibold mb-2 p-2 text-gray-800 border-b-4 border-blue-800 rounded shadow bg-blue-200">
            Postal Code
          </label>
          <input
            type="text"
            name="postal"
            value={postCode}
            onChange={(e) => setFormInputs({ ...formInputs, postCode: e.target.value })}
            placeholder="12345"
            className="block w-full px-3 py-1.5 text-gray-700 bg-white border border-gray-300 rounded transition focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {(isError || isSuccess) && (
          <MessagesContainer msg={msg} isSuccess={isSuccess} isError={isError} />
        )}

        <FormButton
          text={{ loading: "Processing", default: "Register" }}
          isLoading={isLoading}
          icon={<TiUserAdd className="mb-[-2px] ml-1" size={27} />}
        />
      </form>
    </div>
  );
}
