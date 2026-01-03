import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaBell, FaCheckCircle, FaCalendarAlt, FaClock, FaBriefcase, FaUser, FaClipboardCheck, FaPlane } from 'react-icons/fa';
import { employeeAPI } from '../services/employeeService';
import '../styles/Auth.css';

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    // Refresh dashboard data when navigating back
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchDashboardData();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();

      const [profile, attendance, leaves] = await Promise.all([
        employeeAPI.getProfile(),
        employeeAPI.getAttendance(month, year),
        employeeAPI.getLeaves()
      ]);

      setDashboardData({
        profile: profile.data.user,
        attendance: attendance.data,
        leaves: leaves.data
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ fontSize: '24px', color: '#0d7377' }}>Loading dashboard...</div>
      </div>
    );
  }

  const attendanceSummary = dashboardData?.attendance?.summary || {};
  const leavesSummary = dashboardData?.leaves?.summary || {};
  const leaveBalance = dashboardData?.leaves?.leaveBalance || {};
  const todayAttendance = dashboardData?.attendance?.attendance?.[0];
  
  // Calculate metrics
  const attendanceRate = attendanceSummary.totalWorkingDays > 0 
    ? Math.round((attendanceSummary.daysPresent / attendanceSummary.totalWorkingDays) * 100) 
    : 0;
  
  const totalLeaveBalance = (leaveBalance.paidTimeOff || 15) + (leaveBalance.sickLeave || 10);
  const usedPaidLeave = leavesSummary.paidLeave?.used || 0;
  const totalPaidLeave = leavesSummary.paidLeave?.total || 15;
  const availablePaidLeave = leavesSummary.paidLeave?.available || 15;
  
  const totalWorkHours = dashboardData?.attendance?.attendance?.reduce((sum, record) => 
    sum + (record.workHours || 0), 0) || 0;

  // Get recent activities
  const recentActivities = [];
  if (todayAttendance?.checkIn) {
    const checkInTime = new Date(todayAttendance.checkIn).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    recentActivities.push({
      icon: <FaCheckCircle />,
      title: 'Checked in',
      time: `Today at ${checkInTime}`,
      color: '#10b981'
    });
  }
  
  const recentLeaves = dashboardData?.leaves?.leaves?.slice(0, 3) || [];
  recentLeaves.forEach(leave => {
    recentActivities.push({
      icon: <FaCheckCircle />,
      title: `Leave request ${leave.status.toLowerCase()}`,
      time: new Date(leave.createdAt).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      color: leave.status === 'Approved' ? '#10b981' : leave.status === 'Pending' ? '#f59e0b' : '#ef4444'
    });
  });

  return (
    <div className="employee-dashboard-container">
      {/* Top Navigation Bar */}
      <nav className="top-navbar">
        <div className="navbar-left">
          <div className="brand-logo">
            <FaUsers size={30} />
          </div>
          <div className="brand-info">
            <h1 className="brand-title">HR Portal</h1>
            <p className="brand-subtitle">Employee Dashboard</p>
          </div>
        </div>
        
        <div className="navbar-right">
          <button className="notification-btn">
            <FaBell size={20} />
            <span className="notification-badge">3</span>
          </button>
          <div className="user-profile-menu" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
            <div className="user-avatar-nav">{user?.name?.charAt(0)?.toUpperCase()}</div>
            <div className="user-info-nav">
              <p className="user-name-nav">{user?.name || 'John Anderson'}</p>
              <p className="user-role-nav">{user?.role || 'Employee'}</p>
            </div>
          </div>
          
          {showProfileDropdown && (
            <div className="profile-dropdown" style={{
              position: 'absolute',
              top: '70px',
              right: '20px',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              padding: '8px',
              minWidth: '200px',
              zIndex: 1000
            }}>
              <button 
                onClick={() => navigate('/employee/profile')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <FaUser /> My Profile
              </button>
              <button 
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  color: '#e53e3e',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button className="tab-btn active">Dashboard</button>
        <button className="tab-btn" onClick={() => navigate('/employee/attendance')}>Attendance</button>
        <button className="tab-btn" onClick={() => navigate('/employee/timeoff')}>Time Off</button>
      </div>

      {/* Main Content */}
      <div className="dashboard-main-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2 className="welcome-title">Welcome back, {user?.name?.split(' ')[0] || 'John'}! 👋</h2>
          <p className="welcome-subtitle">Here's what's happening with your work today</p>
        </div>

        {/* Employee Profile Card */}
        <div 
          className="profile-card-large" 
          onClick={() => navigate('/employee/profile')}
          style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
          }}
        >
          <div className="profile-card-avatar">
            <div className="avatar-circle">{user?.name?.charAt(0)?.toUpperCase() || 'J'}</div>
          </div>
          <div className="profile-card-info">
            <div className="profile-main-info">
              <h3 className="profile-name">{user?.name || 'John Anderson'}</h3>
              <p className="profile-title">{dashboardData?.profile?.jobTitle || 'Senior Software Engineer'}</p>
              <div className="profile-meta">
                <span className="profile-meta-item">🏢 {dashboardData?.profile?.department || 'Engineering'}</span>
                <span className="profile-meta-item">📍 {dashboardData?.profile?.location || 'New York, USA'}</span>
              </div>
              <div className="profile-contact">
                <span className="contact-item">✉️ {user?.email || 'john.anderson@company.com'}</span>
                <span className="contact-item">📞 {user?.phone || '+1 234 567 8900'}</span>
              </div>
              {todayAttendance?.checkIn && (
                <div className="check-in-info">
                  <FaClock className="clock-icon" />
                  <span>Checked in at {new Date(todayAttendance.checkIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              )}
            </div>
          </div>
          <div className="profile-status-badge">
            <span className="status-dot"></span>
            {todayAttendance ? 'Present' : 'Not Checked In'}
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon" style={{ backgroundColor: '#10b98120', color: '#10b981' }}>
              <FaCheckCircle />
            </div>
            <div className="metric-content">
              <p className="metric-label">Attendance Rate</p>
              <h3 className="metric-value">{attendanceRate}%</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ backgroundColor: '#3b82f620', color: '#3b82f6' }}>
              <FaCalendarAlt />
            </div>
            <div className="metric-content">
              <p className="metric-label">Time Off Remaining</p>
              <h3 className="metric-value">{totalLeaveBalance} days</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ backgroundColor: '#8b5cf620', color: '#8b5cf6' }}>
              <FaClock />
            </div>
            <div className="metric-content">
              <p className="metric-label">Hours This Month</p>
              <h3 className="metric-value">{Math.round(totalWorkHours)} hrs</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}>
              <FaBriefcase />
            </div>
            <div className="metric-content">
              <p className="metric-label">Active Projects</p>
              <h3 className="metric-value">8</h3>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="two-column-layout">
          {/* Left Column - Recent Activity */}
          <div className="left-column">
            <div className="activity-card">
              <h3 className="card-title">Recent Activity</h3>
              <div className="activity-list">
                {recentActivities.length > 0 ? (
                  recentActivities.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon" style={{ backgroundColor: `${activity.color}20`, color: activity.color }}>
                        {activity.icon}
                      </div>
                      <div className="activity-content">
                        <p className="activity-title">{activity.title}</p>
                        <p className="activity-time">{activity.time}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>No recent activity</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Leave Balance & Quick Actions */}
          <div className="right-column">
            <div className="leave-balance-card">
              <div className="leave-card-header">
                <FaCalendarAlt className="leave-icon" />
                <h3>Leave Balance</h3>
              </div>
              <div className="leave-stats">
                <div className="leave-stat-row">
                  <span className="leave-label">Total Leave</span>
                  <span className="leave-value">{totalPaidLeave} days</span>
                </div>
                <div className="leave-stat-row">
                  <span className="leave-label">Used</span>
                  <span className="leave-value">{usedPaidLeave} days</span>
                </div>
                <div className="leave-progress">
                  <div className="leave-progress-bar" style={{ 
                    width: `${totalPaidLeave > 0 ? (usedPaidLeave / totalPaidLeave * 100) : 0}%` 
                  }}></div>
                </div>
                <div className="leave-stat-row">
                  <span className="leave-label">Remaining</span>
                  <span className="leave-value-large">{availablePaidLeave} days</span>
                </div>
              </div>
              <button className="request-leave-btn" onClick={() => navigate('/employee/timeoff')}>
                Request Time Off
              </button>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-card">
              <h3 className="card-title">Quick Actions</h3>
              <div className="quick-actions-list">
                <button 
                  className="quick-action-btn"
                  onClick={() => navigate('/employee/profile')}
                  style={{ backgroundColor: '#14b8a615', color: '#14b8a6' }}
                >
                  <span className="action-icon"><FaUser /></span>
                  <span className="action-label">View My Profile</span>
                </button>
                <button 
                  className="quick-action-btn"
                  onClick={() => navigate('/employee/attendance')}
                  style={{ backgroundColor: '#3b82f615', color: '#3b82f6' }}
                >
                  <span className="action-icon"><FaClipboardCheck /></span>
                  <span className="action-label">My Attendance</span>
                </button>
                <button 
                  className="quick-action-btn"
                  onClick={() => navigate('/employee/timeoff')}
                  style={{ backgroundColor: '#8b5cf615', color: '#8b5cf6' }}
                >
                  <span className="action-icon"><FaPlane /></span>
                  <span className="action-label">Time Off Requests</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
