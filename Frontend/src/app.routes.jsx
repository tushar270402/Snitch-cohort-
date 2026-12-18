import { createBrowserRouter } from "react-router";
import Register from "./features/auth/pages/Register";
import Login from "./features/auth/pages/Login";
import CreateProduct from "./features/products/pages/CreateProduct";

export const routes = createBrowserRouter([
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/",
        element: <h1>Welcome to snitch</h1>
    },
    {
        path : "/create-product",
        element : <CreateProduct/>
    }
])