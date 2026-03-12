import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import './App.css'
import Navbar from './Components/Navbar'
import JoinNowPage from './Components/JoinNowPage'
import Home from './Components/Home';
import LoginPage from './Components/LoginPage';
import FindMatchesPage from './Components/FindMatchesPage';
import CampaignPage from './Components/CampaignPage';
import AnalyticsPage from './Components/AnalyticsPage';
import VerifiedProfilesPage from './Components/VerifiedProfilesPage';
import BrandSignup from './Components/BrandSignup';
import InfluencerSignup from './Components/InfluencerSignup';
import ForgotPassword from './Components/ForgotPassword';
import OTPVerify from './Components/OTPVerify';

function App() {
  const location = useLocation();

  return (
    <>
      {/* <Navbar /> */}
      
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/JoinNowPage"
          element={<JoinNowPage />}
        />
        <Route
          path="/LoginPage"
          element={<LoginPage />}
        />
        <Route
          path="/FindMatchesPage"
          element={<FindMatchesPage />}
        />
        <Route
          path="/CampaignPage"
          element={<CampaignPage />}
        />
        <Route
          path="/AnalyticsPage"
          element={<AnalyticsPage />}
        />
        <Route
          path="/VerifiedProfilesPage"
          element={<VerifiedProfilesPage />}
        />
        <Route
          path="/BrandSignup"
          element={<BrandSignup />}
        />
        <Route
          path="/InfluencerSignup"
          element={<InfluencerSignup />}
        />
        <Route
          path="/ForgotPassword"
          element={<ForgotPassword />}
        />
        <Route
          path="/OTPVerify"
          element={<OTPVerify />}
        />
      </Routes>
    
    </>
  )
}

export default App;
