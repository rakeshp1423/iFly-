// src/App.js

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/Login";
import MainLayout from "./layouts/MainLayout"; // Import the new layout
import HomePage from "./pages/HomePage"; // Import HomePage if needed
import SignupPage from "./pages/Signup"; // Import SignupPage if needed
import TrackFlightPage from "./pages/Trackflights";
const App = () => {
  return (
    <Router>
      <Routes>
        {/* --- Routes WITH Navbar --- */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          {/* You can add other pages that need a navbar here */}
        </Route>

        {/* --- Routes WITHOUT Navbar --- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/track-flight" element={<TrackFlightPage />} />
        {/* HomePage with its own Navbar */}
      </Routes>
    </Router>
  );
};

export default App;