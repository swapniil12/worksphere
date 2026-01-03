import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaCheckCircle, FaTimesCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { employeeAPI } from '../services/employeeService';
import './EmployeeAttendance.css';

const EmployeeAttendance = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [attendance, setAttendance] = useState([]);
  const [summary, setSummary] = useState({ daysPresent: 0, leaveCount: 0, totalWorkingDays: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, [currentDate]);

  useEffect(() => {
    checkTodayStatus();
  }, [attendance]);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError('');
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();
      
      const response = await employeeAPI.getAttendance(month, year);
      
      if (response.success) {
        setAttendance(response.data.attendance);
        setSummary(response.data.summary);
      }
    } catch (err) {
      console.error('Fetch attendance error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to load attendance');
    } finally {
      setLoading(false);
    }
  };

  const checkTodayStatus = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayRecord = attendance.find(record => {
      const recordDate = new Date(record.date);
      recordDate.setHours(0, 0, 0, 0);
      return recordDate.getTime() === today.getTime();
    });

    if (todayRecord) {
      setCheckedIn(!!todayRecord.checkIn);
      setCheckedOut(!!todayRecord.checkOut);
    } else {
      setCheckedIn(false);
      setCheckedOut(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      setError('');
      setSuccess('');
      const response = await employeeAPI.checkIn();
      
      if (response.success) {
        setSuccess('✓ Checked in successfully!');
        setCheckedIn(true);
        await fetchAttendance();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Check-in error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to check in');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleCheckOut = async () => {
    try {
      setError('');
      setSuccess('');
      const response = await employeeAPI.checkOut();
      
      if (response.success) {
        setSuccess('✓ Checked out successfully!');
        setCheckedOut(true);
        await fetchAttendance();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Check-out error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to check out');
      setTimeout(() => setError(''), 5000);
    }
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="attendance-container">
      {/* Header */}
      <div className="attendance-header">
        <button className="back-btn" onClick={() => navigate('/employee/dashboard')}>
          ← Back to Dashboard
        </button>
        <h1>My Attendance</h1>
      </div>

      {error && <div className="error-alert">❌ {error}</div>}
      {success && <div className="success-alert">✓ {success}</div>}

      {!checkedIn && attendance.length === 0 && (
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto 1.5rem',
          padding: '1rem 1.5rem',
          background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '24px' }}>💡</span>
          <p style={{ margin: 0, color: '#4a5568', fontSize: '14px' }}>
            <strong>Getting Started:</strong> Click the "Check In" button below to start tracking your attendance for today. You can check out when you're done for the day.
          </p>
        </div>
      )}

      {/* Check-in/Check-out Section */}
      <div className="checkin-section">
        <div className="checkin-card">
          <div className="checkin-info">
            <FaClock className="checkin-icon" />
            <div>
              <h3>Today's Attendance</h3>
              <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          <div className="checkin-actions">
            <button 
              className="checkin-btn"
              onClick={handleCheckIn}
              disabled={checkedIn}
            >
              <FaCheckCircle />
              {checkedIn ? 'Checked In' : 'Check In'}
            </button>
            <button 
              className="checkout-btn"
              onClick={handleCheckOut}
              disabled={!checkedIn || checkedOut}
            >
              <FaTimesCircle />
              {checkedOut ? 'Checked Out' : 'Check Out'}
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="summary-icon" style={{ background: '#d1fae5', color: '#10b981' }}>
            <FaCheckCircle />
          </div>
          <div className="summary-content">
            <p className="summary-label">Days Present</p>
            <h3 className="summary-value">{summary.daysPresent}</h3>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon" style={{ background: '#fee2e2', color: '#ef4444' }}>
            <FaTimesCircle />
          </div>
          <div className="summary-content">
            <p className="summary-label">Leave Days</p>
            <h3 className="summary-value">{summary.leaveCount}</h3>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon" style={{ background: '#eff6ff', color: '#3b82f6' }}>
            <FaCalendarAlt />
          </div>
          <div className="summary-content">
            <p className="summary-label">Total Working Days</p>
            <h3 className="summary-value">{summary.totalWorkingDays}</h3>
          </div>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="month-navigation">
        <button className="month-nav-btn" onClick={previousMonth}>
          <FaChevronLeft />
        </button>
        <h2>{monthYear}</h2>
        <button className="month-nav-btn" onClick={nextMonth}>
          <FaChevronRight />
        </button>
      </div>

      {/* Attendance Table */}
      <div className="attendance-table-container">
        {loading ? (
          <div className="table-loading">
            <div className="spinner"></div>
            <p>Loading attendance...</p>
          </div>
        ) : attendance.length === 0 ? (
          <div className="no-data-message" style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)',
            borderRadius: '12px'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '36px'
            }}>
              <FaCalendarAlt />
            </div>
            <h3 style={{ fontSize: '20px', color: '#1a202c', marginBottom: '8px' }}>No Attendance Records Yet</h3>
            <p style={{ color: '#718096', fontSize: '14px', marginBottom: '20px' }}>Start tracking your attendance by checking in above</p>
            <div style={{
              display: 'flex',
              gap: '20px',
              justifyContent: 'center',
              marginTop: '24px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>📅</div>
                <p style={{ fontSize: '12px', color: '#718096' }}>Track Daily</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏰</div>
                <p style={{ fontSize: '12px', color: '#718096' }}>Auto Calculate</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
                <p style={{ fontSize: '12px', color: '#718096' }}>View Reports</p>
              </div>
            </div>
          </div>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Work Hours</th>
                <th>Extra Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record._id}>
                  <td className="date-cell">{formatDate(record.date)}</td>
                  <td>{formatTime(record.checkIn)}</td>
                  <td>{formatTime(record.checkOut)}</td>
                  <td>{record.workHours ? `${record.workHours} hrs` : '-'}</td>
                  <td>{record.extraHours ? `${record.extraHours} hrs` : '-'}</td>
                  <td>
                    <span className={`status-badge status-${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EmployeeAttendance;
