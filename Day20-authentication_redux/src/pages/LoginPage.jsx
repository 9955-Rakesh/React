import React, { useState } from 'react'
import { useAuth } from '../Hooks/authHooks'



const LoginPage = () => {

    let {navigate,
    register,
    handleSubmit,
    errors,
loginform} = useAuth();


  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()

    setLoading(true)

    // Demo login logic
    setTimeout(() => {
      setLoading(false)
      alert("Login Successful!")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080B16] px-4 py-10">

      <div className="w-full max-w-6xl grid md:grid-cols-2 bg-[#111827] rounded-3xl overflow-hidden shadow-2xl border border-gray-800">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to from-indigo-600 via-purple-700 to-indigo-900">

          <h1 className="text-white text-3xl font-bold">
            Nexora<span className="text-purple-300">.</span>
          </h1>

          <div>
            <h2 className="text-4xl font-bold text-white leading-tight">
              Welcome back to your digital world.
            </h2>

            <p className="text-indigo-100 mt-5 text-lg">
              Manage your workspace, track your progress
              and stay connected with everything that matters.
            </p>
          </div>

          <p className="text-indigo-200 text-sm">
            © 2026 Nexora. All rights reserved.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12 lg:p-16">

          <div className="mb-8">
            <p className="text-indigo-400 font-semibold text-sm">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              Sign in to your account
            </h2>

            <p className="text-gray-400 mt-2">
              Enter your details to continue.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(loginform)} className="space-y-5">

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Email Address
              </label>

              <input
              {...register("email", {
                required:"email is required",
              })}
                type="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
              />
              {errors.email &&  <p className='text-red'>{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm">
                  Password
                </label>

                <button
                  type="button"
                  className="text-indigo-400 text-sm hover:text-indigo-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                 {...register("password",{
                    required:"Password is required",
                    minLength:{
                        value:8,
                        message:"minimum 8 characters are required",
                    }
                })}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 pr-20 rounded-xl bg-[#1F2937] border border-gray-700 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              {errors.password &&  <p className='text-red'>{errors.password.message}</p>}


                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-indigo-400"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input
                  type="checkbox"
                  className="accent-indigo-500"
                />
                Remember me
              </label>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition duration-300 shadow-lg shadow-indigo-600/20 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="h-px bg-gray-700 flex-1"></div>
            <span className="text-gray-500 text-sm">OR CONTINUE WITH</span>
            <div className="h-px bg-gray-700 flex-1"></div>
          </div>

          {/* Google Login UI */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-700 text-white hover:bg-gray-800 transition"
          >
            <span className="font-bold text-lg">G</span>
            Continue with Google
          </button>

          {/* Signup */}
          <p className="text-center text-gray-400 text-sm mt-8">
            Don't have an account?{" "}
            <button
            onClick={() => navigate("/register")}

              className="text-indigo-400 font-semibold hover:text-indigo-300"
            >
              Create account
            </button>
          </p>

        </div>

      </div>
    </div>
  )
}

export default LoginPage
