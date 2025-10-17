import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Layout from "./Layout.jsx";
import { FirebaseProvider } from "./context/Firebase.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home.jsx";
import Signin from "./pages/Signin.jsx";
import Register from "./pages/Register.jsx";
import Services from "./pages/Servioces.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";
import Chat from "./pages/Chat.jsx";
import ChatList from "./pages/ChatList.jsx";
import Database from "./pages/Database.jsx";
import Data from "./pages/Data.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="login" element={<Signin />} />
      <Route path="register" element={<Register />} />
      <Route path="about" element={<About/>} />
      <Route path="database" element={<Data/>} />
      <Route
        element={
          <ProtectedRoute>
            <Outlet />
          </ProtectedRoute>
        }
      >
        <Route path="services" element={<Services/>} />
        <Route path="profile" element={<Profile/>} />  
        <Route path="chat/:id" element={<Chat/>} />      
        <Route path="chat" element={<ChatList/>} />      
      </Route>
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FirebaseProvider>
      <RouterProvider router={router} />
    </FirebaseProvider>
  </StrictMode>
);
