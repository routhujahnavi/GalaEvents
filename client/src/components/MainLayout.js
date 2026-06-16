import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: '80px' }}>
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
