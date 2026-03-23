import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Bug, MessageSquare, LogOut, X } from 'lucide-react';
import './Sidebar.css';

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/bug-report', label: 'Bug Report', icon: Bug },
    { path: '/feedback', label: 'Feedback', icon: MessageSquare },
    { path: '/logout', label: 'Logout', icon: LogOut },
  ];

  const mainItems = menuItems.slice(0, -1);
  const logoutItem = menuItems[menuItems.length - 1];

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        
        
        <nav className="sidebar-nav">
          {mainItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="sidebar-bottom">
          <Link
            to={logoutItem.path}
            className={`sidebar-link ${location.pathname === logoutItem.path ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            <logoutItem.icon size={20} />
            <span>{logoutItem.label}</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;