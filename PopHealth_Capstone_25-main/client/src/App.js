import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login/login';
import Signup from './pages/Signup/signup';
import LandingPage from './pages/LandingPage/landing';
import SurveyComponent from './components/survey/SurveyComponent';
import AdminDashboard from './pages/AdminDashboard/dashboard';
import AdminEditProfile from './pages/Profile/admineditprofile';
import CompletedSurvey from './pages/CompletedSurvey/complete';
import NewUser from './pages/AdminDashboard/new-user';
import QrPage from "./pages/CompletedSurvey/qrpage";
import PastEntries from "./pages/PastEntries/PastEntries";
import SurveyDetails from "./pages/PastEntries/SurveyDetails";
import SurveyEntryDashboard from './pages/SurveyEntryDashboard/survey-dashboard';
import ApplyReferral from './pages/QRCodeScan&Referral/ApplyReferral';
import ViewProfile from './pages/Profile/viewprofile';

// This is the main App component that sets up the routing for the application
// It uses React Router to define different routes for the application
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn") === "true");

  // Check if the user is logged in by checking local storage
  // If the user is logged in, set the isLoggedIn state to true
  // If the user is not logged in, set the isLoggedIn state to false
  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  // Handle user logout by clearing the local storage and setting isLoggedIn to false
  // This function is called when the user clicks the logout button
  // It clears the local storage and sets the isLoggedIn state to false
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.clear();
  };

  // The main return statement of the App component
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate replace to="/login" />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={isLoggedIn ? <LandingPage onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/survey" element={isLoggedIn ? <SurveyComponent onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/admin-dashboard" element={isLoggedIn ? <AdminDashboard onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/admin-edit-profile/:id" element={isLoggedIn ? <AdminEditProfile onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/add-new-user" element={isLoggedIn ? <NewUser onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/survey-entries" element={isLoggedIn ? <SurveyEntryDashboard onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/qrcode" element={isLoggedIn ? <QrPage onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/past-entries" element={isLoggedIn ? <PastEntries onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/survey/:id" element={isLoggedIn ? <SurveyDetails onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/apply-referral" element={isLoggedIn ? <ApplyReferral onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
        <Route path="/view-profile" element={isLoggedIn ? <ViewProfile onLogout={handleLogout} /> : <Navigate replace to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;