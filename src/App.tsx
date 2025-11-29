
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index from "./pages/Index"
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Stock } from "./pages/Stock";

import ProductStockDetails from "./pages/ProductStockDetails";
import Products from "./pages/Products";
import Operations from "./pages/Operations"
import Operation from "./pages/Operation"
import CreateOperation from "./pages/CreateOperation"
import SalesReport from "./pages/SalesReport";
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
      { path: "operations", element: <Operations/>},
      { path: "operations/operation/:id" ,element: <Operation />},
      { path: "operations/new", element: <CreateOperation/>},
      { path: "sales-reports", element:<SalesReport/>}
      //{ path: "*", element: <Dashboard /> } // Fallback for unknown routes within layout
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "*", element: <Login /> }, // go to test for now
]);

export default function App() {
  return <RouterProvider router={router} />;
}

