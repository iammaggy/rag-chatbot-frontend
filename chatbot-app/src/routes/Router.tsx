import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout/MainLayout';

const Router: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />} />
    </Routes>
  )
}

export default Router