import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaPlus, FaTimes, FaCalendarAlt, FaFileUpload, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';
import { employeeAPI } from '../services/employeeService';
import './EmployeeLeaves.css';

const EmployeeLeaves = () => {
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [leaveBalance, setLeaveBalance] = useState({ paidTimeOff: 15, sickLeave: 10, unpaidLeave: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [leaveForm, setLeaveForm] = useState({
    leaveType: 'Paid Time Off',
    startDate: '',
    endDate: '',
    numberOfDays: 1,
    reason: '',
    attachment: '',
  });

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      
      // For demo: Get leave requests from localStorage
      const storedRequests = JSON.parse(localStorage.getItem('leaveRequests') || '[]');
      // Filter to show only current user's requests
      const currentUserName = JSON.parse(localStorage.getItem('user'))?.name || 'Employee';
      const userLeaves = storedRequests.filter(req => req.userId?.name === currentUserName);
      
      setLeaves(userLeaves);
      setLeaveBalance({ paidTimeOff: 15, sickLeave: 10, unpaidLeave: 0 });
      
      /* Uncomment when backend is ready
      const response = await employeeAPI.getLeaves();
      
      if (response.success) {
        setLeaves(response.data.leaves);
        setLeaveBalance(response.data.leaveBalance);
      }
      */
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load leaves');
    } finally {
      setLoading(false);
    }
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return 1;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setLeaveForm({ ...leaveForm, [name]: value });

    // Auto-calculate days when dates change
    if (name === 'startDate' || name === 'endDate') {
      const days = calculateDays(
        name === 'startDate' ? value : leaveForm.startDate,
        name === 'endDate' ? value : leaveForm.endDate
      );
      setLeaveForm({ ...leaveForm, [name]: value, numberOfDays: days });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!leaveForm.startDate || !leaveForm.endDate || !leaveForm.reason) {
      setError('Please fill in all required fields');
      setTimeout(() => setError(''), 3000);
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      
      // For demo: Store in localStorage so HR can see it
      const newLeaveRequest = {
        _id: 'l' + Date.now(),
        userId: { name: JSON.parse(localStorage.getItem('user'))?.name || 'Employee' },
        startDate: leaveForm.startDate,
        endDate: leaveForm.endDate,
        leaveType: leaveForm.leaveType,
        reason: leaveForm.reason,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      
      // Get existing leave requests from localStorage
      const existingRequests = JSON.parse(localStorage.getItem('leaveRequests') || '[]');
      existingRequests.push(newLeaveRequest);
      localStorage.setItem('leaveRequests', JSON.stringify(existingRequests));
      
      // Add to local state
      setLeaves([newLeaveRequest, ...leaves]);
      
      setSuccess('✓ Leave request submitted successfully!');
      setShowModal(false);
      setLeaveForm({
        leaveType: 'Paid Time Off',
        startDate: '',
        endDate: '',
        numberOfDays: 1,
        reason: '',
        attachment: '',
      });
      setTimeout(() => setSuccess(''), 3000);
      
      /* Uncomment when backend is ready
      const response = await employeeAPI.applyLeave(leaveForm);
      
      if (response.success) {
        setSuccess('✓ Leave request submitted successfully!');
        setShowModal(false);
        setLeaveForm({
          leaveType: 'Paid Time Off',
          startDate: '',
          endDate: '',
          numberOfDays: 1,
          reason: '',
          attachment: '',
        });
        await fetchLeaves();
        setTimeout(() => setSuccess(''), 3000);
      }
      */
    } catch (err) {
      console.error('Leave submission error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to submit leave request');
      setTimeout(() => setError(''), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
        return <FaCheckCircle className="status-icon-approved" />;
      case 'Rejected':
        return <FaTimesCircle className="status-icon-rejected" />;
      default:
        return <FaClock className="status-icon-pending" />;
    }
  };

  const getAvailableBalance = (type) => {
    switch (type) {
      case 'Paid Time Off':
        return leaveBalance.paidTimeOff;
      case 'Sick Leave':
        return leaveBalance.sickLeave;
      case 'Unpaid Leave':
        return leaveBalance.unpaidLeave;
      default:
        return 0;
    }
  };

  const usedLeaves = (type) => {
    const initialBalance = type === 'Paid Time Off' ? 15 : type === 'Sick Leave' ? 10 : 0;
    return initialBalance - getAvailableBalance(type);
  };

  return (
    <div className="leaves-container">
      {/* Header */}
      <div className="leaves-header">
        <button className="back-btn" onClick={() => navigate('/employee/dashboard')}>
          ← Back to Dashboard
        </button>
        <h1>Time Off Requests</h1>
        <button className="request-leave-header-btn" onClick={() => setShowModal(true)}>
          <FaPlus /> Request Time Off
        </button>
      </div>

      {error && <div className="error-alert">❌ {error}</div>}
      {success && <div className="success-alert">✓ {success}</div>}

      {leaves.length === 0 && (
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto 1.5rem',
          padding: '1rem 1.5rem',
          background: 'linear-gradient(135deg, #0d737715 0%, #14a19f15 100%)',
          borderRadius: '8px',
          borderLeft: '4px solid #0d7377',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '24px' }}>💡</span>
          <p style={{ margin: 0, color: '#4a5568', fontSize: '14px' }}>
            <strong>Plan Your Time Off:</strong> You have {leaveBalance.paidTimeOff} paid days and {leaveBalance.sickLeave} sick days available. Click "Request Time Off" to submit your first leave request.
          </p>
        </div>
      )}

      {/* Leave Balance Cards */}
      <div className="leave-balance-section">
        <h2>Leave Balance</h2>
        <div className="balance-cards">
          <div className="balance-card pto-card">
            <div className="balance-icon">
              <FaPlane />
            </div>
            <div className="balance-content">
              <h3>Paid Time Off</h3>
              <div className="balance-stats">
                <div className="balance-stat">
                  <span className="balance-label">Available</span>
                  <span className="balance-value">{leaveBalance.paidTimeOff} days</span>
                </div>
                <div className="balance-stat">
                  <span className="balance-label">Used</span>
                  <span className="balance-value">{usedLeaves('Paid Time Off')} days</span>
                </div>
              </div>
              <div className="balance-progress">
                <div 
                  className="balance-progress-bar"
                  style={{ width: `${(usedLeaves('Paid Time Off') / 15) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="balance-card sick-card">
            <div className="balance-icon">
              <FaCalendarAlt />
            </div>
            <div className="balance-content">
              <h3>Sick Leave</h3>
              <div className="balance-stats">
                <div className="balance-stat">
                  <span className="balance-label">Available</span>
                  <span className="balance-value">{leaveBalance.sickLeave} days</span>
                </div>
                <div className="balance-stat">
                  <span className="balance-label">Used</span>
                  <span className="balance-value">{usedLeaves('Sick Leave')} days</span>
                </div>
              </div>
              <div className="balance-progress">
                <div 
                  className="balance-progress-bar"
                  style={{ width: `${(usedLeaves('Sick Leave') / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="balance-card unpaid-card">
            <div className="balance-icon">
              <FaClock />
            </div>
            <div className="balance-content">
              <h3>Unpaid Leave</h3>
              <div className="balance-stats">
                <div className="balance-stat">
                  <span className="balance-label">Taken</span>
                  <span className="balance-value">{leaveBalance.unpaidLeave} days</span>
                </div>
                <div className="balance-stat">
                  <span className="balance-label">No Limit</span>
                  <span className="balance-value">∞</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Leave History */}
      <div className="leave-history-section">
        <h2>Leave History</h2>
        {loading ? (
          <div className="table-loading">
            <div className="spinner"></div>
            <p>Loading leave history...</p>
          </div>
        ) : leaves.length === 0 ? (
          <div className="no-data-message" style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'linear-gradient(135deg, #0d737720 0%, #14a19f20 100%)',
            borderRadius: '12px'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              margin: '0 auto 20px',
              background: 'linear-gradient(135deg, #0d7377 0%, #14a19f 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '40px',
              animation: 'float 3s ease-in-out infinite'
            }}>
              <FaPlane style={{ transform: 'rotate(-45deg)' }} />
            </div>
            <h3 style={{ fontSize: '24px', color: '#1a202c', marginBottom: '12px' }}>No Leave Requests Yet</h3>
            <p style={{ color: '#718096', fontSize: '15px', marginBottom: '30px', maxWidth: '400px', margin: '0 auto 30px' }}>
              Plan your time off! You have <strong>{leaveBalance.paidTimeOff} paid days</strong> and <strong>{leaveBalance.sickLeave} sick days</strong> available
            </p>
            <button className="request-leave-btn" onClick={() => setShowModal(true)} style={{
              padding: '14px 32px',
              fontSize: '16px',
              background: 'linear-gradient(135deg, #0d7377 0%, #14a19f 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: '600',
              boxShadow: '0 4px 12px rgba(13,115,119,0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <FaPlus /> Request Your First Time Off
            </button>
            <div style={{
              display: 'flex',
              gap: '30px',
              justifyContent: 'center',
              marginTop: '40px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>🏖️</div>
                <p style={{ fontSize: '13px', color: '#718096' }}>Vacation</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>🏥</div>
                <p style={{ fontSize: '13px', color: '#718096' }}>Sick Leave</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>👨‍👩‍👧‍👦</div>
                <p style={{ fontSize: '13px', color: '#718096' }}>Personal</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>🎉</div>
                <p style={{ fontSize: '13px', color: '#718096' }}>Celebration</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="leave-table-container">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Applied On</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((leave) => (
                  <tr key={leave._id}>
                    <td className="leave-type-cell">{leave.leaveType}</td>
                    <td>{formatDate(leave.startDate)}</td>
                    <td>{formatDate(leave.endDate)}</td>
                    <td className="days-cell">{leave.numberOfDays}</td>
                    <td className="reason-cell">{leave.reason}</td>
                    <td>
                      <span className={`status-badge-leave status-${leave.status.toLowerCase()}`}>
                        {getStatusIcon(leave.status)}
                        {leave.status}
                      </span>
                    </td>
                    <td>{formatDate(leave.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Apply Leave Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Request Time Off</h2>
              <button className="close-modal-btn" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="leave-form">
              <div className="form-group">
                <label>Leave Type *</label>
                <select
                  name="leaveType"
                  value={leaveForm.leaveType}
                  onChange={handleFormChange}
                  required
                >
                  <option value="Paid Time Off">Paid Time Off ({leaveBalance.paidTimeOff} days available)</option>
                  <option value="Sick Leave">Sick Leave ({leaveBalance.sickLeave} days available)</option>
                  <option value="Unpaid Leave">Unpaid Leave</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={leaveForm.startDate}
                    onChange={handleFormChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>End Date *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={leaveForm.endDate}
                    onChange={handleFormChange}
                    min={leaveForm.startDate || new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Number of Days</label>
                <input
                  type="number"
                  name="numberOfDays"
                  value={leaveForm.numberOfDays}
                  readOnly
                  className="readonly-input"
                />
              </div>

              <div className="form-group">
                <label>Reason *</label>
                <textarea
                  name="reason"
                  value={leaveForm.reason}
                  onChange={handleFormChange}
                  rows="4"
                  placeholder="Please provide a reason for your leave request..."
                  required
                />
              </div>

              <div className="form-group">
                <label>Attachment (optional)</label>
                <div className="file-input-wrapper">
                  <FaFileUpload />
                  <input
                    type="text"
                    name="attachment"
                    value={leaveForm.attachment}
                    onChange={handleFormChange}
                    placeholder="URL to supporting document..."
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-modal-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="submit-modal-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeLeaves;
