import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FileProvider } from './context/FileContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';   // ✅ make sure this is your updated Home.tsx
import Upload from './pages/Upload';
import MyFiles from './pages/MyFiles';
import Contact from './pages/Contact';


function App() {
  return (
    <AuthProvider>
      <FileProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Navigation />
            
            <main className="flex-1">
              <Routes>
                {/* Default redirect to login */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Routes */}
                <Route path="/home" element={
                  <ProtectedRoute>
                    <Home />   {/* ✅ your updated Home.tsx will load here */}
                  </ProtectedRoute>
                } />
                <Route path="/upload" element={
                  <ProtectedRoute>
                    <Upload />
                  </ProtectedRoute>
                } />
                <Route path="/my-files" element={
                  <ProtectedRoute>
                    <MyFiles />
                  </ProtectedRoute>
                } />
                <Route path="/contact" element={
                  <ProtectedRoute>
                    <Contact />
                  </ProtectedRoute>
                } />

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Routes>
            </main>
            
            <Footer />
          </div>
        </Router>
      </FileProvider>
    </AuthProvider>
  );
}

export default App;
