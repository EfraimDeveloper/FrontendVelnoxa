import { useState } from 'react';
import './App.css';
import './components/layout/MainLayout';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard/Dashboard';
function App() {

  return (
        <MainLayout>
         <Dashboard/>
        </MainLayout>
  )
}

export default App
