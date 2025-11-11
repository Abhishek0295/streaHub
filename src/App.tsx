import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import DashboardLayout from './components/Dashboard/DashboardLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PlansPage from './pages/PlansPage';
import TermsPage from './pages/TermsPage';
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import StreamPage from './pages/dashboard/StreamPage';
import StreamsPage from './pages/dashboard/StreamsPage';
import FriendsPage from './pages/dashboard/FriendsPage';
import PaymentsPage from './pages/dashboard/PaymentsPage';
import ProfilePage from './pages/dashboard/ProfilePage';
import SettingsPage from './pages/dashboard/SettingsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                  <HomePage />
                </main>
                <Footer />
              </div>
            } />
            
            <Route path="/about" element={
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                  <AboutPage />
                </main>
                <Footer />
              </div>
            } />
            
            <Route path="/plans" element={
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                  <PlansPage />
                </main>
                <Footer />
              </div>
            } />
            
            <Route path="/terms" element={
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                  <TermsPage />
                </main>
                <Footer />
              </div>
            } />

            {/* Auth routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />

            {/* Dashboard routes */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="stream" element={<StreamPage />} />
              <Route path="streams" element={<StreamsPage />} />
              <Route path="friends" element={<FriendsPage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;