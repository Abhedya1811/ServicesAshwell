import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import HomePage from "./pages/homePage.jsx";
import Dashboard from "./pages/dashboard.jsx";
import AddAppliancesBox from "./boxs/addApplicancesBox.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} /> 
        <Route path="/dashboard" element={<Dashboard />} />
       
        <Route path="/addAppliances" element={ <AddAppliancesBox />} />
        <Route path="/customers" element={<App />} /> 
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
