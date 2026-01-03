import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { hrAPI } from '../services/hrService';

const HRDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('employees');
  const [loading, setLoading] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    statistics: { totalEmployees: 18, presentToday: 13, onLeave: 3, absent: 2 },
    employees: [
      { _id: '1', name: 'John Anderson', jobTitle: 'Senior Software Engineer', department: 'Engineering', status: 'Present', checkInTime: '2026-01-03T09:00:00', employeeId: 'EMP001' },
      { _id: '2', name: 'Sarah Johnson', jobTitle: 'Product Manager', department: 'Product Management', status: 'Present', checkInTime: '2026-01-03T08:45:00', employeeId: 'EMP002' },
      { _id: '3', name: 'Mike Davis', jobTitle: 'UI/UX Designer', department: 'Design', status: 'On Leave', checkInTime: null, employeeId: 'EMP003' },
      { _id: '4', name: 'Emily Brown', jobTitle: 'HR Manager', department: 'Human Resources', status: 'Present', checkInTime: '2026-01-03T09:15:00', employeeId: 'EMP004' },
      { _id: '5', name: 'David Wilson', jobTitle: 'DevOps Engineer', department: 'Engineering', status: 'Absent', checkInTime: null, employeeId: 'EMP005' },
      { _id: '6', name: 'Lisa Anderson', jobTitle: 'Marketing Director', department: 'Marketing', status: 'Present', checkInTime: '2026-01-03T09:30:00', employeeId: 'EMP006' },
      { _id: '7', name: 'Tom Martinez', jobTitle: 'Sales Manager', department: 'Sales', status: 'Present', checkInTime: '2026-01-03T08:30:00', employeeId: 'EMP007' },
      { _id: '8', name: 'Anna Taylor', jobTitle: 'Data Analyst', department: 'Analytics', status: 'On Leave', checkInTime: null, employeeId: 'EMP008' },
      { _id: '9', name: 'Chris Lee', jobTitle: 'Backend Developer', department: 'Engineering', status: 'Present', checkInTime: '2026-01-03T09:00:00', employeeId: 'EMP009' },
      { _id: '10', name: 'Rachel Kim', jobTitle: 'Content Writer', department: 'Marketing', status: 'Present', checkInTime: '2026-01-03T09:20:00', employeeId: 'EMP010' },
      { _id: '11', name: 'James Wilson', jobTitle: 'Frontend Developer', department: 'Engineering', status: 'Present', checkInTime: '2026-01-03T08:50:00', employeeId: 'EMP011' },
      { _id: '12', name: 'Jennifer Garcia', jobTitle: 'QA Engineer', department: 'Quality Assurance', status: 'Present', checkInTime: '2026-01-03T09:10:00', employeeId: 'EMP012' },
      { _id: '13', name: 'Robert Brown', jobTitle: 'Business Analyst', department: 'Product Management', status: 'Present', checkInTime: '2026-01-03T08:55:00', employeeId: 'EMP013' },
      { _id: '14', name: 'Maria Rodriguez', jobTitle: 'Graphic Designer', department: 'Design', status: 'Present', checkInTime: '2026-01-03T09:05:00', employeeId: 'EMP014' },
      { _id: '15', name: 'Kevin Zhang', jobTitle: 'Full Stack Developer', department: 'Engineering', status: 'On Leave', checkInTime: null, employeeId: 'EMP015' },
      { _id: '16', name: 'Jessica White', jobTitle: 'Customer Success Manager', department: 'Customer Support', status: 'Present', checkInTime: '2026-01-03T09:25:00', employeeId: 'EMP016' },
      { _id: '17', name: 'Daniel Moore', jobTitle: 'Security Engineer', department: 'Security', status: 'Absent', checkInTime: null, employeeId: 'EMP017' },
      { _id: '18', name: 'Amanda Chen', jobTitle: 'Scrum Master', department: 'Product Management', status: 'Present', checkInTime: '2026-01-03T08:40:00', employeeId: 'EMP018' }
    ]
  });
  const [attendanceData, setAttendanceData] = useState([
    { _id: 'a1', userId: { name: 'John Anderson', jobTitle: 'Senior Software Engineer' }, checkIn: '2026-01-03T09:00:00', checkOut: '2026-01-03T18:15:00', workHours: 9.25, status: 'Present' },
    { _id: 'a2', userId: { name: 'Sarah Johnson', jobTitle: 'Product Manager' }, checkIn: '2026-01-03T08:45:00', checkOut: '2026-01-03T17:45:00', workHours: 9.0, status: 'Present' },
    { _id: 'a3', userId: { name: 'Mike Davis', jobTitle: 'UI/UX Designer' }, checkIn: null, checkOut: null, workHours: 0, status: 'Leave' },
    { _id: 'a4', userId: { name: 'Emily Brown', jobTitle: 'HR Manager' }, checkIn: '2026-01-03T09:15:00', checkOut: '2026-01-03T18:30:00', workHours: 9.25, status: 'Present' },
    { _id: 'a5', userId: { name: 'David Wilson', jobTitle: 'DevOps Engineer' }, checkIn: null, checkOut: null, workHours: 0, status: 'Absent' },
    { _id: 'a6', userId: { name: 'Lisa Anderson', jobTitle: 'Marketing Director' }, checkIn: '2026-01-03T09:30:00', checkOut: '2026-01-03T18:00:00', workHours: 8.5, status: 'Present' },
    { _id: 'a7', userId: { name: 'Tom Martinez', jobTitle: 'Sales Manager' }, checkIn: '2026-01-03T08:30:00', checkOut: '2026-01-03T17:30:00', workHours: 9.0, status: 'Present' },
    { _id: 'a8', userId: { name: 'Anna Taylor', jobTitle: 'Data Analyst' }, checkIn: null, checkOut: null, workHours: 0, status: 'Leave' },
    { _id: 'a9', userId: { name: 'Chris Lee', jobTitle: 'Backend Developer' }, checkIn: '2026-01-03T09:00:00', checkOut: '2026-01-03T18:10:00', workHours: 9.17, status: 'Present' },
    { _id: 'a10', userId: { name: 'Rachel Kim', jobTitle: 'Content Writer' }, checkIn: '2026-01-03T09:20:00', checkOut: '2026-01-03T18:00:00', workHours: 8.67, status: 'Present' },
    { _id: 'a11', userId: { name: 'James Wilson', jobTitle: 'Frontend Developer' }, checkIn: '2026-01-03T08:50:00', checkOut: '2026-01-03T18:05:00', workHours: 9.25, status: 'Present' },
    { _id: 'a12', userId: { name: 'Jennifer Garcia', jobTitle: 'QA Engineer' }, checkIn: '2026-01-03T09:10:00', checkOut: '2026-01-03T18:20:00', workHours: 9.17, status: 'Present' },
    { _id: 'a13', userId: { name: 'Robert Brown', jobTitle: 'Business Analyst' }, checkIn: '2026-01-03T08:55:00', checkOut: '2026-01-03T17:55:00', workHours: 9.0, status: 'Present' },
    { _id: 'a14', userId: { name: 'Maria Rodriguez', jobTitle: 'Graphic Designer' }, checkIn: '2026-01-03T09:05:00', checkOut: '2026-01-03T18:00:00', workHours: 8.92, status: 'Present' },
    { _id: 'a15', userId: { name: 'Kevin Zhang', jobTitle: 'Full Stack Developer' }, checkIn: null, checkOut: null, workHours: 0, status: 'Leave' },
    { _id: 'a16', userId: { name: 'Jessica White', jobTitle: 'Customer Success Manager' }, checkIn: '2026-01-03T09:25:00', checkOut: '2026-01-03T18:25:00', workHours: 9.0, status: 'Present' },
    { _id: 'a17', userId: { name: 'Daniel Moore', jobTitle: 'Security Engineer' }, checkIn: null, checkOut: null, workHours: 0, status: 'Absent' },
    { _id: 'a18', userId: { name: 'Amanda Chen', jobTitle: 'Scrum Master' }, checkIn: '2026-01-03T08:40:00', checkOut: '2026-01-03T17:50:00', workHours: 9.17, status: 'Present' }
  ]);
  const [leaveRequests, setLeaveRequests] = useState([
    { _id: 'l1', userId: { name: 'Mike Davis' }, startDate: '2026-01-03', endDate: '2026-01-05', leaveType: 'Paid Time Off', reason: 'Family vacation', status: 'Approved' },
    { _id: 'l2', userId: { name: 'Anna Taylor' }, startDate: '2026-01-02', endDate: '2026-01-03', leaveType: 'Sick Leave', reason: 'Medical appointment', status: 'Approved' },
    { _id: 'l3', userId: { name: 'Kevin Zhang' }, startDate: '2026-01-03', endDate: '2026-01-04', leaveType: 'Paid Time Off', reason: 'Personal matter', status: 'Approved' },
    { _id: 'l4', userId: { name: 'Jessica White' }, startDate: '2026-01-06', endDate: '2026-01-10', leaveType: 'Paid Time Off', reason: 'Planned vacation', status: 'Pending' },
    { _id: 'l5', userId: { name: 'Robert Brown' }, startDate: '2026-01-08', endDate: '2026-01-09', leaveType: 'Sick Leave', reason: 'Doctor visit', status: 'Pending' },
    { _id: 'l6', userId: { name: 'David Wilson' }, startDate: '2026-01-03', endDate: '2026-01-03', leaveType: 'Unpaid Leave', reason: 'Personal emergency', status: 'Pending' },
    { _id: 'l7', userId: { name: 'Lisa Anderson' }, startDate: '2026-01-15', endDate: '2026-01-22', leaveType: 'Paid Time Off', reason: 'Annual leave', status: 'Pending' }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    companyName: 'WorkSphere Inc',
    companyCode: 'WS',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Employee',
    department: '',
    jobTitle: '',
    manager: '',
    location: '',
    dateOfJoining: new Date().toISOString().split('T')[0]
  });
  const [createEmployeeError, setCreateEmployeeError] = useState('');
  const [createEmployeeSuccess, setCreateEmployeeSuccess] = useState('');
  const [creatingEmployee, setCreatingEmployee] = useState(false);

  // Load leave requests from localStorage on mount and when tab changes
  useEffect(() => {
    if (activeTab === 'timeoff') {
      loadLeaveRequests();
    }
  }, [activeTab]);

  const loadLeaveRequests = () => {
    // Get leave requests from localStorage (submitted by employees)
    const storedRequests = JSON.parse(localStorage.getItem('leaveRequests') || '[]');
    
    // Merge with dummy data
    const dummyRequests = [
      { _id: 'l1', userId: { name: 'Mike Davis' }, startDate: '2026-01-03', endDate: '2026-01-05', leaveType: 'Paid Time Off', reason: 'Family vacation', status: 'Approved' },
      { _id: 'l2', userId: { name: 'Anna Taylor' }, startDate: '2026-01-02', endDate: '2026-01-03', leaveType: 'Sick Leave', reason: 'Medical appointment', status: 'Approved' },
      { _id: 'l3', userId: { name: 'Kevin Zhang' }, startDate: '2026-01-03', endDate: '2026-01-04', leaveType: 'Paid Time Off', reason: 'Personal matter', status: 'Approved' },
      { _id: 'l4', userId: { name: 'Jessica White' }, startDate: '2026-01-06', endDate: '2026-01-10', leaveType: 'Paid Time Off', reason: 'Planned vacation', status: 'Pending' },
      { _id: 'l5', userId: { name: 'Robert Brown' }, startDate: '2026-01-08', endDate: '2026-01-09', leaveType: 'Sick Leave', reason: 'Doctor visit', status: 'Pending' },
      { _id: 'l6', userId: { name: 'David Wilson' }, startDate: '2026-01-03', endDate: '2026-01-03', leaveType: 'Unpaid Leave', reason: 'Personal emergency', status: 'Pending' },
      { _id: 'l7', userId: { name: 'Lisa Anderson' }, startDate: '2026-01-15', endDate: '2026-01-22', leaveType: 'Paid Time Off', reason: 'Annual leave', status: 'Pending' }
    ];
    
    // Combine and remove duplicates
    const allRequests = [...storedRequests, ...dummyRequests];
    setLeaveRequests(allRequests);
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    setCreateEmployeeError('');
    setCreateEmployeeSuccess('');

    // Validation
    if (!newEmployee.firstName || !newEmployee.lastName || !newEmployee.email || !newEmployee.phone || !newEmployee.department || !newEmployee.jobTitle || !newEmployee.location || !newEmployee.dateOfJoining) {
      setCreateEmployeeError('Please fill in all required fields');
      return;
    }

    setCreatingEmployee(true);

    try {
      console.log('Creating employee with data:', newEmployee);
      const response = await hrAPI.createEmployee(newEmployee);
      console.log('Create employee response:', response);
      
      if (response.success) {
        const emailStatus = response.emailSent ? '✅ Email sent successfully!' : '⚠️ Email failed - share credentials manually';
        setCreateEmployeeSuccess(
          `Employee created successfully!\n\n✓ Login ID: ${response.data.credentials.loginId}\n✓ Employee ID: ${response.data.employee.employeeId}\n✓ Temporary Password: ${response.data.credentials.temporaryPassword}\n\n${emailStatus}\nCredentials sent to: ${response.data.employee.email}`
        );
        
        // Reset form
        setNewEmployee({
          companyName: 'WorkSphere Inc',
          companyCode: 'WS',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          role: 'Employee',
          department: '',
          jobTitle: '',
          manager: '',
          location: '',
          dateOfJoining: new Date().toISOString().split('T')[0]
        });
        
        // Close modal after 5 seconds
        setTimeout(() => {
          setShowAddEmployeeModal(false);
          setCreateEmployeeSuccess('');
          // Refresh dashboard (in real app, refetch employees)
        }, 5000);
      }
    } catch (error) {
      console.error('Create employee error:', error);
      console.error('Error details:', error.response?.data);
      setCreateEmployeeError(
        error.response?.data?.message || 'Failed to create employee. Please try again.'
      );
    } finally {
      setCreatingEmployee(false);
    }
  };

  // Commented out API calls to show dummy data
  // useEffect(() => {
  //   fetchDashboardData();
  // }, []);

  // useEffect(() => {
  //   if (activeTab === 'attendance') {
  //     fetchAttendance();
  //   } else if (activeTab === 'timeoff') {
  //     fetchLeaveRequests();
  //   }
  // }, [activeTab]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserDropdown && !event.target.closest('.user-dropdown-container')) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserDropdown]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await hrAPI.getDashboardStats();
      if (response.success) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await hrAPI.getAttendanceRecords({ date: new Date().toISOString().split('T')[0] });
      if (response.success) {
        setAttendanceData(response.data.attendance);
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchLeaveRequests = async () => {
    try {
      const response = await hrAPI.getLeaveRequests();
      if (response.success) {
        setLeaveRequests(response.data.leaves);
      }
    } catch (error) {
      console.error('Error fetching leave requests:', error);
    }
  };

  const handleApproveLeave = async (leaveId) => {
    // Update local state for dummy data
    setLeaveRequests(prevRequests =>
      prevRequests.map(leave =>
        leave._id === leaveId ? { ...leave, status: 'Approved' } : leave
      )
    );
    
    // Update in localStorage
    const storedRequests = JSON.parse(localStorage.getItem('leaveRequests') || '[]');
    const updatedRequests = storedRequests.map(leave =>
      leave._id === leaveId ? { ...leave, status: 'Approved' } : leave
    );
    localStorage.setItem('leaveRequests', JSON.stringify(updatedRequests));
    
    // Update statistics
    setDashboardData(prev => ({
      ...prev,
      statistics: {
        ...prev.statistics,
        onLeave: prev.statistics.onLeave + 1
      }
    }));

    alert('Leave request approved successfully');
    
    // Uncomment below when backend is ready
    /*
    try {
      const response = await hrAPI.approveLeave(leaveId);
      if (response.success) {
        fetchLeaveRequests();
        fetchDashboardData();
        alert('Leave request approved successfully');
      }
    } catch (error) {
      console.error('Error approving leave:', error);
      alert(error.response?.data?.message || 'Failed to approve leave');
    }
    */
  };

  const handleRejectLeave = async (leaveId) => {
    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;
    
    // Update local state for dummy data
    setLeaveRequests(prevRequests =>
      prevRequests.map(leave =>
        leave._id === leaveId ? { ...leave, status: 'Rejected' } : leave
      )
    );
    
    // Update in localStorage
    const storedRequests = JSON.parse(localStorage.getItem('leaveRequests') || '[]');
    const updatedRequests = storedRequests.map(leave =>
      leave._id === leaveId ? { ...leave, status: 'Rejected' } : leave
    );
    localStorage.setItem('leaveRequests', JSON.stringify(updatedRequests));

    alert('Leave request rejected');
    
    // Uncomment below when backend is ready
    /*
    try {
      const response = await hrAPI.rejectLeave(leaveId, reason);
      if (response.success) {
        fetchLeaveRequests();
        alert('Leave request rejected');
      }
    } catch (error) {
      console.error('Error rejecting leave:', error);
      alert('Failed to reject leave');
    }
    */
  };

  const getStatusBadgeStyle = (status) => {
    const baseStyle = {
      padding: '6px 14px',
      borderRadius: '8px',
      fontSize: '13px',
      fontWeight: '600',
      display: 'inline-block'
    };

    switch (status) {
      case 'Present':
        return { ...baseStyle, background: '#d1fae5', color: '#065f46' };
      case 'On Leave':
      case 'Leave':
        return { ...baseStyle, background: '#fef3c7', color: '#92400e' };
      case 'Absent':
        return { ...baseStyle, background: '#fee2e2', color: '#991b1b' };
      default:
        return baseStyle;
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const getStatusIndicator = (status) => {
    const colors = {
      'Present': '#10b981',
      'On Leave': '#f59e0b',
      'Absent': '#ef4444'
    };
    return (
      <div style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: colors[status] || '#9ca3af',
        position: 'absolute',
        top: '16px',
        right: '16px',
        border: '2px solid white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }} />
    );
  };

  const filteredEmployees = dashboardData.employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: '0' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '20px 40px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '48px', height: '48px', background: '#10b981', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
                <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>HR Portal</div>
              <div style={{ fontSize: '13px', color: '#6b7280' }}>Management System</div>
            </div>
          </div>
          
          <div style={{ flex: 1, maxWidth: '500px', margin: '0 40px', position: 'relative' }}>
            <svg style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="18" height="18" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 16px 11px 44px',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                fontSize: '14px',
                outline: 'none',
                background: '#f9fafb'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative', cursor: 'pointer', padding: '8px' }}>
              <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <div style={{ position: 'absolute', top: '6px', right: '6px', width: '10px', height: '10px', background: '#ef4444', borderRadius: '50%', border: '2px solid white' }} />
            </div>
            <div style={{ position: 'relative' }} className="user-dropdown-container">
              <div 
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
              >
                <div style={{ width: '40px', height: '40px', background: '#e5e7eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>{user?.name || 'Admin User'}</div>
                  <div style={{ fontSize: '12px', color: '#9ca3af' }}>{user?.role || 'Administrator'}</div>
                </div>
                <svg width="16" height="16" fill="#9ca3af" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              
              {showUserDropdown && (
                <div style={{
                  position: 'absolute',
                  top: '60px',
                  right: '0',
                  width: '240px',
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  zIndex: 1000,
                  overflow: 'hidden'
                }}>
                  <div style={{ padding: '16px', borderBottom: '1px solid #f3f4f6' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '2px' }}>
                      {user?.name || 'Admin User'}
                    </div>
                    <div style={{ fontSize: '13px', color: '#6b7280' }}>
                      {user?.email || 'admin@company.com'}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowUserDropdown(false);
                      logout();
                      navigate('/login');
                    }}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: 'none',
                      background: 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#ef4444',
                      fontWeight: '500',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '0 40px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '0' }}>
          {['employees', 'attendance', 'timeoff'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '16px 28px',
                border: 'none',
                background: 'transparent',
                color: activeTab === tab ? '#10b981' : '#6b7280',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                borderBottom: activeTab === tab ? '3px solid #10b981' : '3px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              {tab === 'timeoff' ? 'Time Off' : tab === 'employees' ? 'Employees' : 'Attendance'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 40px' }}>
        {/* Statistics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
          <StatCard 
            icon={<svg width="24" height="24" fill="#6b7280" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            label="Total Employees" 
            value={dashboardData.statistics.totalEmployees} 
          />
          <StatCard 
            icon={<svg width="24" height="24" fill="#6b7280" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            label="Present Today" 
            value={dashboardData.statistics.presentToday} 
          />
          <StatCard 
            icon={<svg width="24" height="24" fill="#6b7280" viewBox="0 0 24 24"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            label="On Leave" 
            value={dashboardData.statistics.onLeave} 
          />
          <StatCard 
            icon={<svg width="24" height="24" fill="#6b7280" viewBox="0 0 24 24"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            label="Absent" 
            value={dashboardData.statistics.absent} 
          />
        </div>

        {/* Employees Tab */}
        {activeTab === 'employees' && (
          <>
            {/* Add Employee Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
              <button
                onClick={() => setShowAddEmployeeModal(true)}
                style={{
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#059669'}
                onMouseOut={(e) => e.currentTarget.style.background = '#10b981'}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Add Employee
              </button>
            </div>

            {filteredEmployees.length === 0 ? (
              <div style={{ background: 'white', borderRadius: '12px', padding: '60px 24px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>No employees found</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Try adjusting your search query</div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                {filteredEmployees.map((employee) => (
              <div
                key={employee._id}
                onClick={() => navigate(`/hr/employee/${employee._id}`)}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                  border: '1px solid #f3f4f6',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
                }}
              >
                {getStatusIndicator(employee.status)}
                
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '20px' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    background: '#e5e7eb',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6b7280',
                    flexShrink: 0
                  }}>
                    <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '17px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>
                      {employee.name}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '2px' }}>
                      {employee.jobTitle}
                    </div>
                    <div style={{ fontSize: '13px', color: '#9ca3af' }}>
                      {employee.department}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={getStatusBadgeStyle(employee.status)}>
                    {employee.status}
                  </div>
                  {employee.checkInTime && (
                    <div style={{ fontSize: '13px', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {formatTime(employee.checkInTime)}
                    </div>
                  )}
                </div>
              </div>
            ))}
              </div>
            )}
          </>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>Daily Attendance</h3>
              <p style={{ fontSize: '13px', color: '#6b7280' }}>
                {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            {attendanceData.length === 0 ? (
              <div style={{ padding: '60px', textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>No attendance records</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Attendance records will appear here</div>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f3f4f6' }}>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Employee</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Check In</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Check Out</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Work Hours</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((record) => (
                    <tr key={record._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '16px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '36px', height: '36px', background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            👤
                          </div>
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                              {record.userId?.name}
                            </div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>
                              {record.userId?.jobTitle}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '16px 12px', fontSize: '14px', color: '#111827' }}>
                        {formatTime(record.checkIn)}
                      </td>
                      <td style={{ padding: '16px 12px', fontSize: '14px', color: '#111827' }}>
                        {formatTime(record.checkOut)}
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        <div style={{ padding: '4px 12px', background: '#dbeafe', color: '#1e40af', borderRadius: '12px', display: 'inline-block', fontSize: '13px', fontWeight: '600' }}>
                          {record.workHours ? `${record.workHours.toFixed(1)}h` : '0h'}
                        </div>
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        <div style={getStatusBadgeStyle(record.status)}>
                          {record.status}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Time Off Tab */}
        {activeTab === 'timeoff' && (
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>Time Off Requests</h3>
                <p style={{ fontSize: '13px', color: '#6b7280' }}>
                  {leaveRequests.filter(l => l.status === 'Pending').length} pending requests
                </p>
              </div>
              <button style={{
                padding: '10px 20px',
                background: '#14b8a6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Approve All
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f3f4f6' }}>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Employee</th>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Start Date</th>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>End Date</th>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Type</th>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '12px', fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '60px', textAlign: 'center' }}>
                      <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏖️</div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>No leave requests</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Leave requests will appear here</div>
                    </td>
                  </tr>
                ) : leaveRequests.map((leave) => (
                  <tr key={leave._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '16px 12px', fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                      {leave.userId?.name}
                    </td>
                    <td style={{ padding: '16px 12px', fontSize: '14px', color: '#111827' }}>
                      {formatDate(leave.startDate)}
                    </td>
                    <td style={{ padding: '16px 12px', fontSize: '14px', color: '#111827' }}>
                      {formatDate(leave.endDate)}
                    </td>
                    <td style={{ padding: '16px 12px' }}>
                      <div style={{
                        padding: '4px 12px',
                        background: leave.leaveType === 'Paid Time Off' ? '#dbeafe' : leave.leaveType === 'Sick Leave' ? '#e0e7ff' : '#fef3c7',
                        color: leave.leaveType === 'Paid Time Off' ? '#1e40af' : leave.leaveType === 'Sick Leave' ? '#4338ca' : '#92400e',
                        borderRadius: '12px',
                        display: 'inline-block',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {leave.leaveType === 'Paid Time Off' ? 'Paid time Off' : leave.leaveType === 'Sick Leave' ? 'Sick time off' : 'Unpaid Leave'}
                      </div>
                    </td>
                    <td style={{ padding: '16px 12px' }}>
                      <div style={{
                        padding: '4px 12px',
                        background: leave.status === 'Pending' ? '#fef3c7' : leave.status === 'Approved' ? '#d4f4dd' : '#ffe5e5',
                        color: leave.status === 'Pending' ? '#92400e' : leave.status === 'Approved' ? '#0d7377' : '#dc2626',
                        borderRadius: '12px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {leave.status === 'Pending' && '⏱'}
                        {leave.status === 'Approved' && '✓'}
                        {leave.status === 'Rejected' && '✗'}
                        {leave.status}
                      </div>
                    </td>
                    <td style={{ padding: '16px 12px' }}>
                      {leave.status === 'Pending' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => handleApproveLeave(leave._id)}
                            style={{
                              width: '32px',
                              height: '32px',
                              background: '#d4f4dd',
                              color: '#0d7377',
                              border: 'none',
                              borderRadius: '50%',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '16px'
                            }}
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => handleRejectLeave(leave._id)}
                            style={{
                              width: '32px',
                              height: '32px',
                              background: '#ffe5e5',
                              color: '#dc2626',
                              border: 'none',
                              borderRadius: '50%',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '16px'
                            }}
                          >
                            ✗
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      {showAddEmployeeModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>
                Add New Employee
              </h2>
              <button
                onClick={() => {
                  setShowAddEmployeeModal(false);
                  setCreateEmployeeError('');
                  setCreateEmployeeSuccess('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  color: '#6b7280',
                  cursor: 'pointer',
                  padding: '4px',
                  lineHeight: 1
                }}
              >
                ×
              </button>
            </div>

            {createEmployeeError && (
              <div style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '16px',
                color: '#991b1b',
                fontSize: '14px'
              }}>
                {createEmployeeError}
              </div>
            )}

            {createEmployeeSuccess && (
              <div style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '8px',
                padding: '16px',
                marginBottom: '16px',
                color: '#166534'
              }}>
                <div style={{ fontWeight: '600', marginBottom: '12px', fontSize: '16px' }}>
                  ✓ Employee Created Successfully!
                </div>
                <div style={{ fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
                  {createEmployeeSuccess}
                </div>
              </div>
            )}

            <form onSubmit={handleCreateEmployee}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={newEmployee.firstName}
                    onChange={(e) => setNewEmployee({ ...newEmployee, firstName: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={newEmployee.lastName}
                    onChange={(e) => setNewEmployee({ ...newEmployee, lastName: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Email *
                </label>
                <input
                  type="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Phone *
                </label>
                <input
                  type="tel"
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Role *
                  </label>
                  <select
                    value={newEmployee.role}
                    onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white'
                    }}
                  >
                    <option value="Employee">Employee</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Department *
                  </label>
                  <input
                    type="text"
                    value={newEmployee.department}
                    onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Job Title *
                </label>
                <input
                  type="text"
                  value={newEmployee.jobTitle}
                  onChange={(e) => setNewEmployee({ ...newEmployee, jobTitle: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Manager
                </label>
                <input
                  type="text"
                  value={newEmployee.manager}
                  onChange={(e) => setNewEmployee({ ...newEmployee, manager: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Location *
                </label>
                <input
                  type="text"
                  value={newEmployee.location}
                  onChange={(e) => setNewEmployee({ ...newEmployee, location: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Date of Joining *
                </label>
                <input
                  type="date"
                  value={newEmployee.dateOfJoining}
                  onChange={(e) => setNewEmployee({ ...newEmployee, dateOfJoining: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddEmployeeModal(false);
                    setCreateEmployeeError('');
                    setCreateEmployeeSuccess('');
                  }}
                  style={{
                    padding: '10px 20px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    background: 'white',
                    color: '#374151',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingEmployee}
                  style={{
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '6px',
                    background: creatingEmployee ? '#9ca3af' : '#10b981',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: creatingEmployee ? 'not-allowed' : 'pointer'
                  }}
                >
                  {creatingEmployee ? 'Creating...' : 'Create Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// StatCard Component
const StatCard = ({ icon, label, value }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: '28px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    border: '1px solid #f3f4f6'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      background: '#f3f4f6',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '16px'
    }}>
      {icon}
    </div>
    <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '6px', fontWeight: '500' }}>
      {label}
    </div>
    <div style={{ fontSize: '32px', fontWeight: '700', color: '#111827' }}>
      {value}
    </div>
  </div>
);

export default HRDashboard;
