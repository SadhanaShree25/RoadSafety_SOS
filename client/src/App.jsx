import { Routes, Route } from 'react-router-dom';
import { ProtectedLayout } from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EmergencyMapPage from './pages/EmergencyMapPage';
import AISeverity from './pages/AISeverity';
import Contacts from './pages/Contacts';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Assistant from './pages/Assistant';
import TrackPage from './pages/TrackPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/track/:token" element={<TrackPage />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/map" element={<EmergencyMapPage />} />
        <Route path="/ai-severity" element={<AISeverity />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/assistant" element={<Assistant />} />
      </Route>
    </Routes>
  );
}
