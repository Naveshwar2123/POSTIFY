import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import PostDetail from './pages/PostDetail';
import ProfileOptimizer from './pages/ProfileOptimizer';
import ProgressTracker from './pages/ProgressTracker';
import Pricing from './pages/Pricing';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="page-wrapper">
          <Navbar />
          <Toaster position="top-right" toastOptions={{
            style: { borderRadius: '12px', padding: '14px 20px', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' },
            success: { iconTheme: { primary: '#7C3AED', secondary: '#fff' } },
          }} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/post/:dayNumber" element={<ProtectedRoute><PostDetail /></ProtectedRoute>} />
            <Route path="/profile-optimizer" element={<ProtectedRoute><ProfileOptimizer /></ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute><ProgressTracker /></ProtectedRoute>} />
          </Routes>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
