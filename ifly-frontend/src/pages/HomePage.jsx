import React from "react";
import Navbar from "../components/home/Navbar";
import HomeMain from "../components/home/HomeMain";
import MyBookings from "../components/home/MyBookings";
import MyAccount from "../components/home/MyAccount";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <HomeMain />
      <MyBookings />
      <MyAccount />
    </div>
  );
};

export default HomePage;
