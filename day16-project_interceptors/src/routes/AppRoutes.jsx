import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../Layout/AuthLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import MainLayout from "../Layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import HomwPage from "../pages/HomwPage";
import ProductPage from "../pages/ProductPage";
import UsersPage from "../pages/UsersPage";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children:[
        {
          path:"",
          element:<PublicRoute />,
          children: [
        {
          path: "",
          element: <LoginPage />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ],
        }
      ]
    },
    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children:[
            {
              path:"",
              element:<HomwPage />
            },
            {
              path:"users",
              element:<UsersPage />
            },
             {
              path:"products",
              element:<ProductPage />
            }, 
          ]
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;