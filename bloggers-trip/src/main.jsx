import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "./pages/Auth/LoginPage";
import ProfilePage from "./pages/Profile/ProfilePage";
import FeedPage from "./pages/Profile/FeedPage";
import RegisterPage from "./pages/Auth/RegisterPage";

const rootDiv = document.getElementById("root");

const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
	},
	{
		path: "/login",
		element: <LoginPage />,
	},
  {
    path: "register",
    element: <RegisterPage />
  },
	{
		path: "/profile",
		element: <ProfilePage />,
	},
  {
    path: "/feed",
    element: <FeedPage />
  }
]);

createRoot(rootDiv).render(<RouterProvider router={router}/>);
