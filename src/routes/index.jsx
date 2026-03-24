import React from "react";
import { Navigate, createBrowserRouter } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "../components/layout";
import Homepage from "../pages/home";
import Error404 from "../pages/404";
import About from "../pages/about";
import CreateAiImage from "../pages/createAiImage";
import Login from "../pages/login";
import Signup from "../pages/signup";
import EmojiGenertor from "../pages/Emojitotext";
import ForgetPassword from "../pages/ForgotPassword";
import ChangePassword from "../pages/changePassword";
import History from "../pages/History";
import Favorites from "../pages/Favorites";
import Feedback from "../pages/Feedback";
import ImageAnalysis from "../pages/ClarityAnalyzer";
import Comparison from "../pages/Comparison";
import Shop from "../pages/Shop";
import Notification from "../pages/Notification";
import ImageEditor from "../pages/ImageEditor";

// AuthProtection Component
const AuthProtection = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Check token presence for fallback
  const token = localStorage.getItem("vgenai");

  // If no token or user not authenticated, redirect to login
  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Routing Configuration
const Routers = createBrowserRouter([
  // Public Routes
  {
    element: <Layout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/forgetPassword", element: <ForgetPassword /> },
      { path: "/", element: <Homepage /> },
    ],
  },

  // Protected Routes
  {
    path: "/",
    element: (
      <AuthProtection>
        <Layout />
      </AuthProtection>
    ),
    children: [
      { path: "/createAiImage", element: <CreateAiImage /> },
      { path: "/about", element: <About /> },
      { path: "/emoji", element: <EmojiGenertor /> },
      { path: "/changePassword", element: <ChangePassword /> },
      { path: "/history", element: <History /> },
      { path: "/favorites", element: <Favorites /> },
      { path: "/feedback", element: <Feedback /> },
      { path: "/qualitycheck", element: <ImageAnalysis /> },
      { path: "/imagecomparison", element: <Comparison /> },
      { path: "/shop", element: <Shop /> },
      { path: "/notification", element: <Notification /> },
      { path: "/imageedit", element: <ImageEditor /> },
    ],
  },

  // Catch-all for 404
  { path: "*", element: <Error404 /> },
]);

export default Routers;
