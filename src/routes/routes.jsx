import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import { Login } from "../components/Login";
import { Register } from "../components/Register";
import { Home } from "../components/home";
import { Dashboard } from "../components/dashboard";

 export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path:'/',
                element: <Home />
            },
            {
                path: '/Login',
                element: <Login width='w-25' />
            },
            {
                path: '/Register',
                element: <Register width='w-25' />
            }
        ]
    } ,
     {
        path: '/dashboard',
        element: <Dashboard />,
     }
    
])
