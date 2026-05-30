import { BrowserRouter, Routes, Route } from 'react-router';
import Noise from './components/Noise';
import Nav from './components/Nav';
import LandingPage from './pages/LandingPage';
import Services from './pages/Services';
import PatientPortal from './pages/PatientPortal';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Emergency from './pages/Emergency';
import Laboratory from './pages/Laboratory';
import Pharmacy from './pages/Pharmacy';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import Notifications from './pages/Notifications';
import Search from './pages/Search';
import Identity from './pages/Identity';
import Collection from './pages/Collection';
import Archive from './pages/Archive';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full selection:bg-accent selection:text-foreground">
        {/* Global noise texture overlay */}
        <Noise />

        {/* Sticky navigation */}
        <Nav />

        {/* Page routes */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/patient" element={<PatientPortal />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/search" element={<Search />} />
          <Route path="/identity" element={<Identity />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
