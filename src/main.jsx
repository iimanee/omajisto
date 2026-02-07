import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.jsx";
//import ProductList from "./components/ProductList";
import MyCart from "./components/MyCart";
import Signup from "./components/Signup.jsx";
import Wishlist from "./components/Wishlist.jsx";
import LoginPage from "./components/Login.jsx";
import "./index.css";
//import DashboardV from "./pages/DashboardV";
//import DashboardC from "./pages/DashboardC";

const root = document.getElementById("root");
ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />} />
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/Login' element={<LoginPage />}/>
      <Route path='/MyCart' element={<MyCart />} />
      <Route path='/Wishlist' element={<Wishlist />} />
      {/*
      <Route path='/DashboardV' element={<DashboardV />} />
      <Route path='/DashboardC' element={<DashboardC />} /> */}
    </Routes>
  </BrowserRouter>
);