import { Menu, Moon, Sun } from 'lucide-react';
import { Bug } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import './Navbar.css';

function Navbar({ onMenuClick }) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <button className="hamburger-btn" onClick={onMenuClick}>
        <Menu size={24} />
      </button>
      <div className="navbar-brand">
        <Bug size={24} />
        <span>CodeStrive</span>
      </div>
      <button className="theme-toggle-btn" onClick={toggleTheme}>
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </nav>
  );
}

export default Navbar;