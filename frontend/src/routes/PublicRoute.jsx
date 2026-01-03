import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  // If user is already authenticated, redirect to their dashboard
  if (isAuthenticated()) {
    const role = user?.role;
    if (role === 'Employee') {
      return <Navigate to="/employee/dashboard" replace />;
    } else if (role === 'HR') {
      return <Navigate to="/hr/dashboard" replace />;
    } else if (role === 'Admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return children;
};

export default PublicRoute;
