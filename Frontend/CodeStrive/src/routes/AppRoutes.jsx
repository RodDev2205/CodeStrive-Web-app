import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from '../pages/login/Login';
import Dashboard from '../pages/dashboard/Dashboard';
import BugReport from '../pages/bugreport/BugReport';
import Feedback from '../pages/feedback/feedback';
import Logout from '../pages/logout/Logout';
import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';
import './AppRoutes.css';

function AppRoutes() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/*"
        element={
          <div className="app-container">
            <Navbar onMenuClick={handleMenuToggle} />
            <div className="main-content">
              <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />
              <div className="content">
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/bug-report" element={<BugReport />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/logout" element={<Logout />} />
                </Routes>
              </div>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;