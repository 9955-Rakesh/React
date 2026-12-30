import React, { lazy, Suspense } from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router';
import MainLayout from '../layout/MainLayout';
import App from '../App';

let About  = lazy(() => import("../pages/About"));
let Contact  = lazy(() => import("../pages/Contact"));


const AppRoutes = () => {

    let router = createBrowserRouter([
        {
            path:"/",
            element:<MainLayout />,
            children:[
                {
                    path:"",
                    element:<App />
                },
                {
                    path:"about",
                    element:<Suspense fallback={<h1>Loading about</h1>}>
                        <About/>
                    </Suspense>
                },
                {
                    path:"contact",
                    element:<Contact />,
                }
            ]
        }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes