import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { addUser } from "../features/authSlice";

export const useAuth = () => {

    let dispatch = useDispatch();

    const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem("registeredUsers")))  || []

    let navigate = useNavigate();

    let {register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm();

    const loginform = (data)  => {
        let user = registeredUsers.find((val) => {
            return val.email === data.email && val.password === data.password;
        })

        if(!user){
            toast.error("invalid something...");
            return;
        }
      dispatch(addUser(user));
      localStorage.setItem("loggedInUser", JSON.stringify(user));
        toast.success("user logged in")
        reset();
    };
    const registerform = (data) => {
               let arr = [...registeredUsers , data];
        setRegisteredUsers(arr);
        localStorage.setItem("registeredUsers" , JSON.stringify(arr));
        toast.success("user registerd")
    };




    return {
        navigate,
        handleSubmit,
        reset,
        register, 
        errors,
        loginform,
        registerform,
    };
};