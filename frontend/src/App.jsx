import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Countries from './pages/Countries';
import Indicators from './pages/Indicators';
import ClusterResults from './pages/ClusterResults';
import CountryClusters from './pages/CountryClusters';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/indicators" element={<Indicators />} />
            <Route path="/cluster-results" element={<ClusterResults />} />
            <Route path="/country-clusters" element={<CountryClusters />} />
          </Routes>
        </MainLayout>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
