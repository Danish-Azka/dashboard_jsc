import React, { useState, useEffect } from "react";
import {IoEyeOffSharp, IoEyeSharp, IoLogoInstagram, IoLogoTiktok, IoLogoLinkedin } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { loginAdmin } from "../service/adminApi";
const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [warn, setWarn] = useState(false);

  const navigate = useNavigate();

  // cek apakah sudah login
  useEffect(() => {
    const checkLogin = async () => {
      try {
        await axios.get("http://localhost:3008/auth/me", {
          withCredentials: true
        });

        navigate("/main");

      } catch (error) {
        console.log("Belum login");
      }
    };

    checkLogin();
  }, [navigate]);

  const handleShowPassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    if (!email || !password) {
      setWarn(true);
      setError("Email dan password wajib diisi");
      return;
    }

    try {

      await loginAdmin({
        email,
        password
      });

      navigate("/main");

    } catch (error) {

      setError(error.response?.data?.message || "Login gagal");
      setWarn(true);

    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">

        <h1 className="text-center text-[#003835] text-2xl font-bold">DashBoard Login</h1>
        <p className="text-center text-[#007471] ">Jaya Stock Club</p>

        <div className="flex flex-col gap-4 mt-6">

          <input
            type="email"
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Enter Your Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Your Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={handleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <IoEyeOffSharp size={20} /> : <IoEyeSharp size={20} />}
            </button>

          </div>

          {warn && <p className="text-red-500">{error}</p>}

          <button
            onClick={handleSubmit}
            className="font-bold bg-gradient-to-l from-[#003835] to-[#007471] text-[#c1e1de] w- py-2 rounded-lg"
          >
            Login
          </button>

        </div>

        <div className="flex justify-center gap-4 mt-6">
          <a
            href="https://www.instagram.com/azkrmt_"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center"
          >
            <IoLogoInstagram />
          </a>

          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
            <IoLogoTiktok />
          </div>

          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
            <IoLogoLinkedin />
          </div>
        </div>

      </div>

    </div>
  );
};

export default Login;