// src/layouts/MainLayout.js

import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/landingpage/Navbar'; // Adjust this path if needed

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* The Outlet component renders the current route's element */}
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;