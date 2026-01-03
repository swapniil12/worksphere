import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaBell, FaChevronDown } from 'react-icons/fa';
import '../pages/EmployeeDashboard.css';

const EmployeeLayout = ({ children, activeTab }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="employee-layout-container">
      {/* Top Navigation Bar */}
      <nav className="top-navbar">
        <div className="navbar-left">
          <div className="brand-logo">
            <FaUsers size={24} />
          </div>
          <div className="brand-info">
            <h1 className="brand-title">HR Portal</h1>
            <p className="brand-subtitle">For Employees</p>
          </div>
        </div>

        <div className="navbar-center">
          <button 
            className={`nav-tab ${activeTab === 'employees' ? 'active' : ''}`}
            onClick={() => navigate('/employee/dashboard')}
          >
            Employees
          </button>
          <button 
            className={`nav-tab ${activeTab === 'attendance' ? 'active' : ''}`}
            onClick={() => navigate('/employee/attendance')}
          >
            Attendance
          </button>
          <button 
            className={`nav-tab ${activeTab === 'timeoff' ? 'active' : ''}`}
            onClick={() => navigate('/employee/leaves')}
          >
            Time Off
          </button>
        </div>
        
        <div className="navbar-right">
          <button className="notification-btn">
            <FaBell size={20} />
            <span className="notification-badge"></span>
          </button>
          
          <div className="user-profile-dropdown-container">
            <button 
              className="user-profile-btn"
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            >
              <div className="user-avatar-small">{user?.name?.charAt(0)?.toUpperCase() || 'J'}</div>
              <div className="user-info-small">
                <p className="user-name-small">{user?.name || 'John Anderson'}</p>
                <p className="user-role-small">{user?.role || 'Employee'}</p>
              </div>
              <FaChevronDown size={12} />
            </button>

            {showProfileDropdown && (
              <div className="profile-dropdown-menu">
                <div className="dropdown-header">
                  <p className="dropdown-name">{user?.name || 'John Anderson'}</p>
                  <p className="dropdown-title">Senior Software Engineer</p>
                </div>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item" onClick={() => {
                  navigate('/employee/profile');
                  setShowProfileDropdown(false);
                }}>
                  <span className="dropdown-icon">👤</span>
                  My Profile
                </button>
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <span className="dropdown-icon">🚪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {children}
    </div>
  );
};

export default EmployeeLayout;
