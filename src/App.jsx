import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { DataProvider } from './context/DataContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActionHub from './components/FloatingActionHub';
import AuthModal from './components/AuthModal';
import LanguageModal from './components/LanguageModal';
import HomePage from './pages/HomePage';
import DirectoryPage from './pages/DirectoryPage';
import CommitteePage from './pages/CommitteePage';
import EventsPage from './pages/EventsPage';
import NewsPage from './pages/NewsPage';
import DonationsPage from './pages/DonationsPage';
import AdminPage from './pages/AdminPage';
import AdminLoginModal from './components/AdminLoginModal';

export default function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-stone-800 antialiased selection:bg-amber-300 selection:text-red-950 font-sans">
              {/* Header with official logo, visits counter, ENG | GUJ language selector & login */}
              <Header />

              {/* Main Application Routes */}
              <main className="flex-1 flex flex-col">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/vasti-patrak" element={<DirectoryPage />} />
                  <Route path="/directory" element={<DirectoryPage />} />
                  <Route path="/committee" element={<CommitteePage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="/donations" element={<DonationsPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>

              {/* Sticky Floating Action Hub for Mobile & Desktop (Location, Call Hub, WhatsApp) */}
              <FloatingActionHub />

              {/* Global Mobile/Email + OTP Login Modal (Members / Committee) */}
              <AuthModal />

              {/* Dedicated Administrator Email OTP Login Modal */}
              <AdminLoginModal />

              {/* Global Language Selector Modal */}
              <LanguageModal />

              {/* Footer with Shree Kashi Vishwanath Mahadev emblem & Samaj details */}
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </DataProvider>
    </LanguageProvider>
  );
}
