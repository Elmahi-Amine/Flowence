//import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index from "./pages/Index"
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Stock } from "./pages/Stock";
import Test from "./pages/Test";
import ProductStockDetails from "./pages/ProductStockDetails";
import Products from "./pages/Products";
import ProductForm from "./pages/ProductForm";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,   // Main layout wrapper
    children: [
      { index: true, element: <Stock /> },               // Default page
      { path: "dashboard", element: <Dashboard /> },
      { path: "stock", element: <Stock /> },
      { path: "help", element: <Login /> },
      { path: "stock/:sku", element: <ProductStockDetails/> },
      { path: "products", element: <Products /> },
      { path: "products/:sku", element: <ProductForm/> },
      //{ path: "*", element: <Dashboard /> } // Fallback for unknown routes within layout
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "*", element: <Test /> }, // go to test for now
]);

export default function App() {
  return <RouterProvider router={router} />;
}

