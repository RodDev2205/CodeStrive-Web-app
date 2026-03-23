import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear auth state
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    
    // Redirect to login page immediately
    navigate('/');
  }, [navigate]);

  return null;
}

export default Logout;