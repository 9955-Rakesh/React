import React, { useState } from "react";
import { useForm } from "react-hook-form";

const Form = ({ setUsers, setToggle }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  let formSumbit = (data) => {
    (console.log(data), setUsers((prev) => [...prev, data]));
    (reset(), setToggle((prev) => !prev));
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-xl text-white font-bold">Create User</h1>
      <form
        onSubmit={handleSubmit(formSumbit)}
        className='w-90  flex flex-col gap-3 p-4 bg-black text-white rounded border-3 border-white className="p-2 rounded outline-0 border border-white"
         '
      >
        <input
          {...register("name", {
            required: " Name is required?",
            pattern: {
              value: /^\S.*$/,
              message: "Blank spaces are not allowed",
            },
          })}
          className="p-2 rounded outline-0 border border-white"
          type="text"
          placeholder="Name"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        <input
          {...register("email", {
            required: "Email is required?",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please enter valid email;",
            },
          })}
          className="p-2 rounded outline-0 border border-white"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <input
          {...register("mobile", {
            required: "Number is required?",
            minLength: {
              value: 10,
              message: "Minimum 10 numbers are required??",
            },
            maxLength: {
              value: 10,
              message: "maximum 10 numbers are required",
            },
          })}
          className="p-2 rounded outline-0 border border-white"
          type="number"
          placeholder="mobile"
        />
        {errors.mobile && (
          <p className="text-red-500">{errors.mobile.message}</p>
        )}
        <input
          {...register("image", {
            required: "image is required?",
          })}
          className="p-2 rounded outline-0 border border-white"
          type="url"
          placeholder="image"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}
        <button className="text-white bg-blue-700 p-2 rounded-xl cursor-pointer">
          Add user
        </button>
      </form>
    </div>
  );
};

export default Form;
