//import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index from "./pages/Index"
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Stock } from "./pages/Stock";
import Test from "./pages/Test";
import ProductStockDetails from "./pages/ProductStockDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,   // Main layout wrapper
    children: [
      { index: true, element: <Stock /> },               // Default page
      { path: "dashboard", element: <Dashboard /> },
      { path: "stock", element: <Stock /> },
      { path: "help", element: <Login /> },
      { path: "stock/:sku", element: <ProductStockDetails/> }
      //{ path: "*", element: <Dashboard /> } // Fallback for unknown routes within layout
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "*", element: <Test /> }, // go to test for now
]);

export default function App() {
  return <RouterProvider router={router} />;
}

