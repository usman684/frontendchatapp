import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [inputData, setInputData] = useState({});

  const handlerSubmit = () => {
    setLoading(true)
    if(inputData.password !== inputData.confpassword.toLowerCase()){
        setLoading(false)
        return toast.error("Password Doesn't Match")
    }
    try {
        const register = await axios.post(``)
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleInput = (e) => {
    setInputData({
      ...inputData,
      [e.target.id]: e.target.value,
    });
  };

  const selectGender = (selectGender) => {
    setInputData((prev) => ({
      ...prev,
      gender: selectGender === inputData.gender ? "" : selectGender,
    }));
  };

  return (
    <div className="flex flex-col items-center justify-center mix-w-full mx-auto">
      <div className="w-full p-6 rounded-lg shadow-lg bg-gray-400 bg-clip-padding backderop-filter backdrop-blur-lg bg-opacity-0">
        <h1 className="text-3xl font-bold text-center text-gray-300">
          Register
          <span className="text-gray-950">Chatters</span>
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col text-black">
          <div>
            <label className="label p-2">
              <span className="font-bold text-gray-950 text-xl label-text">
                Full Name:
              </span>
            </label>
            <input
              type="text"
              onChange={handleInput}
              name="fullname"
              id="fullname"
              placeholder="Enter Full Name"
              required
              className="w-full input input-bordered h-10"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="font-bold text-gray-950 text-xl label-text">
                UserName:
              </span>
            </label>
            <input
              type="text"
              onChange={handleInput}
              name="username"
              id="username"
              placeholder="Enter User Name"
              required
              className="w-full input input-bordered h-10"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="font-bold text-gray-950 text-xl label-text">
                Email :
              </span>
            </label>
            <input
              type="email"
              onChange={handleInput}
              name="email"
              id="email"
              placeholder="Enter your Email"
              required
              className="w-full input input-bordered h-10"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="font-bold text-gray-950 text-xl label-text">
                Password:
              </span>
            </label>
            <input
              type="password"
              onChange={handleInput}
              name="password"
              id="password"
              placeholder="Enter your Password"
              required
              className="w-full input input-bordered h-10"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="font-bold text-gray-950 text-xl label-text">
                Confirm Password:
              </span>
            </label>
            <input
              type="text"
              onChange={handleInput}
              name="password"
              id="confpassword"
              placeholder="Enter Confirm Password"
              required
              className="w-full input input-bordered h-10"
            />
          </div>

          <div id="gender" className="flex gap-2">
            <label className="cursor-pointer label flex gap2">
              <span className="label-text font-semibold text-gray-950">
                male
              </span>
              <input
                onChange={() => selectGender("male")}
                checked={inputData.gender === "male"}
                type="checkbox"
                className="checkbox checkbox-info"
              />
            </label>
            <label className="cursor-pointer label flex gap2">
              <span className="label-text font-semibold text-gray-950">
                female
              </span>
              <input
                onChange={() => selectGender("female")}
                checked={inputData.gender === "female"}
                type="checkbox"
                className="checkbox checkbox-info"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-4 self-center w-auto px-2 py-1 bg-gray-950 text-lg hover:bg-gray-900 text-white rounded-lg hover: scale-105"
          >
            {loading ? "loading.." : "Register"}
          </button>
        </form>
        <div className="pt-2">
          <p className="text-sm font-semibold text-gray-800">
            Don't Have an Account ?
            <Link to={"/login"}>
              <span className="text-gray-950 font-bold underline cursor-pointer hover:text-green-950">
                LogIn Now!!
              </span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
