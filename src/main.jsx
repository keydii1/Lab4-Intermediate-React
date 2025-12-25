import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PostDetail from "./pages/PostDetail";

// Section 5 Pages (Basic Router Demo)
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import UserProfile from "./pages/UserProfile";

import "./index.css";

/**
 * Section 8: BlogDash Router Configuration
 * - createBrowserRouter with 3 main routes
 * - Protected routes for dashboard
 * - Dynamic route for post details
 */
const router = createBrowserRouter([
  // BlogDash Routes (Main Application)
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <ProtectedRoute />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "post/:postId",
        element: <PostDetail />,
      },
    ],
  },

  // Section 5 Demo Routes (Separate from BlogDash)
  {
    path: "/demo",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "users/:userId",
        element: <UserProfile />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
