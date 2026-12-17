
import './styles/Foundation.css';
import './styles/Academic.css';
import './styles/AI.css';
import './styles/Career.css';

import { Routes, Route, Navigate } from 'react-router-dom';
import Overview from './pages/Overview';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import AcademicHub from './pages/AcademicHub';
import Library from './pages/Library';
import StudyBuddy from './pages/StudyBuddy';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import CareerStudio from './pages/CareerStudio';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<Landing />} />
      <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
      <Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/academic" element={<ProtectedRoute><AcademicHub /></ProtectedRoute>} />
      <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
      <Route path="/study-buddy" element={<ProtectedRoute><StudyBuddy /></ProtectedRoute>} />
      <Route path="/career" element={<CareerStudio />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
