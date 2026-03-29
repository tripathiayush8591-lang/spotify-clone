import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserData } from '../context/User';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const { loginUser, btnLoading } = UserData();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser(form.email, form.password, navigate);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 relative"
      style={{
        backgroundImage: `url('/concert.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="relative z-10 flex flex-col items-center w-full">

        <div className="mb-8">
          <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
          </svg>
        </div>

        <div className="bg-[#121212] bg-opacity-90 rounded-lg p-8 w-full max-w-sm">
          <h1 className="text-white text-3xl font-bold text-center mb-8">Log in to Spotify</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-white text-sm font-semibold">Email or username</label>
              <input
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email or username"
                className="bg-[#2a2a2a] text-white rounded px-4 py-3 text-sm outline-none border border-transparent focus:border-white placeholder-gray-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-white text-sm font-semibold">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="bg-[#2a2a2a] text-white rounded px-4 py-3 text-sm outline-none border border-transparent focus:border-white placeholder-gray-500"
              />
            </div>

            <button
              type="submit"
              disabled={btnLoading}
              className="bg-[#1db954] text-black font-bold rounded-full py-3 mt-2 hover:scale-105 transition-transform duration-150 disabled:bg-gray-400"
            >
              {btnLoading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-white underline hover:text-[#1db954]">
                Sign up for Spotify
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;