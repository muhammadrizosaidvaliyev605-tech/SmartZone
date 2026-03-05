import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import SingUp from "./auth/SingUp";
import Login from "./auth/Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Admin from "./admin/Admin";
import { useStore } from "./store/zustend";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";
import Noutbuk from "./pages/Noutbuk";
import Planshetlar from "./pages/Apple";
import TV from "./pages/Redmi";
import Cart from "./components/Card";
import Navbar from "./components/Navbar";
import Karzina from "./components/Karzina";


export default function App() {
  const isLogin = useStore((state) => state.isLogin);
  const isRole = useStore((state) => state.isRole);
  const setIsLogin = useStore((state) => state.setIsLogin);
  const setIsRole = useStore((state) => state.setIsRole);
  const [cookies] = useCookies(["token"]);
  const data = [
    { title: "React Tutorial" },
    { title: "JavaScript Guide" },
    { title: "CSS Tricks" },
    { title: "Node.js Basics" },
    { title: "MongoDB Guide" },
    { title: "Tailwind CSS Tips" },
  ];
  

  useEffect(() => {
    if (cookies.token) {
      try {
        const claims = jwtDecode(cookies.token);
        if (claims) {
          setIsLogin(true);
          setIsRole(claims.role);
        }
      } catch (err) {
        console.log("Token xatosi:", err);
      }
    }
  }, [cookies.token, setIsLogin, setIsRole]);

  return (
    <Routes>
      {/* Public routes */}
      {!isLogin && (
        <>
          <Route path="/signup" element={<SingUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      )}

      {/* User routes */}
      {isLogin && isRole === "user" && (
        <>
          <Route
            path="/*"
            element={
              <>
                <Header data={data} />
                <Routes>
                  <Route path="/*" element={<Home />} />
                  <Route path="/noutbuk" element={<Noutbuk />} />
                  <Route path="/planshetlar" element={<Planshetlar />} />
                  <Route path="/televizor" element={<TV />} />
                  <Route path="/card" element={<Cart/>} />
                  <Route path="/karzina"element={<Karzina/>}/>
                </Routes>
                <Footer />
              </>
            }
          />
        </>
      )}

      {/* Admin routes */}
      {isLogin && isRole === "admin" && <Route path="/*" element={<Admin />} />}
    </Routes>
  );
}
