
import React, { useState } from 'react'
import { useAuth } from '../Hooks/authHooks'



const RegisterPage = () => {

      let {navigate, register , handleSubmit , errors , registerform} = useAuth();  

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = (e) => {
    e.preventDefault()

    setLoading(true)

    // Demo registration logic
    setTimeout(() => {
      setLoading(false)
      alert("Account Created Successfully!")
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
            <span className="bg-white/20 text-white text-sm px-4 py-2 rounded-full">
              JOIN OUR COMMUNITY
            </span>

            <h2 className="text-4xl font-bold text-white leading-tight mt-7">
              Start your journey with us today.
            </h2>

            <p className="text-indigo-100 mt-5 text-lg">
              Create your account and unlock a smarter
              way to manage your digital workspace.
            </p>
          </div>

          <p className="text-indigo-200 text-sm">
            © 2026 Nexora. All rights reserved.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12 lg:p-14">

          <div className="mb-7">
            <p className="text-indigo-400 font-semibold text-sm">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              Create an account
            </h2>

            <p className="text-gray-400 mt-2">
              Enter your details to create your account.
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit(registerform)} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Full Name
              </label>

              <input
              {...register("name", {
                required:"name is required",
              })}
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
              />
             {errors.name &&  <p className='text-red'>{errors.name.message}</p>}
            </div>

            {/* Email */}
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
                
                className="w-full px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
              />
              {errors.email &&  <p className='text-red'>{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Password
              </label>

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
                  placeholder="Create a password"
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

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                required
                className="accent-indigo-500 mt-1"
              />

              <p className="text-gray-400 text-sm">
                I agree to the{" "}
                <span className="text-indigo-400 cursor-pointer">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-indigo-400 cursor-pointer">
                  Privacy Policy
                </span>
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition duration-300 shadow-lg shadow-indigo-600/20 disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-gray-700 flex-1"></div>
            <span className="text-gray-500 text-sm">OR SIGN UP WITH</span>
            <div className="h-px bg-gray-700 flex-1"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-700 text-white hover:bg-gray-800 transition"
          >
            <span className="font-bold text-lg">G</span>
            Continue with Google
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-400 text-sm mt-7">
            Already have an account?{" "}
            <button
            onClick={() => navigate("/")}
              className="text-indigo-400 font-semibold hover:text-indigo-300"
            >
              Sign In
            </button>
          </p>

        </div>

      </div>
    </div>
  )
}

export default RegisterPage
