import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaBell, FaUser, FaEdit, FaTimes, FaPlus } from 'react-icons/fa';
import { employeeAPI } from '../services/employeeService';
import salaryService from '../services/salaryService';
import '../styles/Auth.css';

const EmployeeProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams(); // Get employee ID from URL params (for HR/Admin viewing)
  const [profile, setProfile] = useState(null);
  const [salary, setSalary] = useState(null);
  const [loadingSalary, setLoadingSalary] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingSection, setEditingSection] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [activeTab, setActiveTab] = useState('resume');
  const [editingPrivateInfo, setEditingPrivateInfo] = useState(false);
  const [editingWage, setEditingWage] = useState(false);
  const [newWage, setNewWage] = useState('');
  const [formData, setFormData] = useState({
    phone: '',
    about: '',
    skills: [],
    certifications: [],
    interests: ''
  });
  const [privateInfoData, setPrivateInfoData] = useState({
    dateOfBirth: '',
    address: '',
    nationality: '',
    personalEmail: '',
    gender: '',
    maritalStatus: '',
    dateOfJoining: '',
    bankAccount: '',
    bankName: '',
    ifscCode: '',
    panNumber: '',
    uanNumber: ''
  });

  useEffect(() => {
    fetchProfile();
    if (activeTab === 'salary') {
      fetchSalary();
    }
  }, [activeTab, id]); // Re-fetch when id changes

  const fetchProfile = async () => {
    try {
      setLoading(true);
      
      // Dummy user data mapped by employee ID
      const dummyUsers = {
        '1': {
          _id: '1',
          employeeId: 'EMP001',
          name: 'John Anderson',
          email: 'john.anderson@worksphere.com',
          phone: '+1234567890',
          role: 'Employee',
          department: 'Engineering',
          jobTitle: 'Senior Software Engineer',
          manager: 'Sarah Johnson',
          location: 'New York',
          dateOfBirth: '1990-05-15',
          gender: 'Male',
          maritalStatus: 'Married',
          address: '123 Tech Street, New York, NY 10001',
          nationality: 'American',
          personalEmail: 'john.a@personal.com',
          dateOfJoining: '2020-03-15',
          bankAccount: '****1234',
          bankName: 'Chase Bank',
          ifscCode: 'CHAS0001234',
          panNumber: 'ABCDE1234F',
          uanNumber: 'UAN123456789',
          about: 'Experienced software engineer with expertise in full-stack development.',
          skills: ['React.js', 'Node.js', 'MongoDB', 'TypeScript'],
          certifications: ['AWS Certified Developer', 'MongoDB Professional'],
          interests: 'Technology, Hiking, Photography'
        },
        '2': {
          _id: '2',
          employeeId: 'EMP002',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@worksphere.com',
          phone: '+1234567891',
          role: 'HR',
          department: 'Human Resources',
          jobTitle: 'HR Manager',
          manager: 'Emily Brown',
          location: 'New York',
          dateOfBirth: '1988-08-22',
          gender: 'Female',
          maritalStatus: 'Single',
          address: '456 HR Avenue, New York, NY 10002',
          nationality: 'American',
          personalEmail: 'sarah.j@personal.com',
          dateOfJoining: '2019-06-01',
          bankAccount: '****5678',
          bankName: 'Bank of America',
          ifscCode: 'BOFA0005678',
          panNumber: 'FGHIJ5678K',
          uanNumber: 'UAN987654321',
          about: 'HR professional focused on employee engagement and talent development.',
          skills: ['Recruitment', 'Employee Relations', 'Performance Management'],
          certifications: ['SHRM-CP', 'HR Analytics'],
          interests: 'Reading, Yoga, Volunteering'
        },
        '3': {
          _id: '3',
          employeeId: 'EMP003',
          name: 'Mike Davis',
          email: 'mike.davis@worksphere.com',
          phone: '+1234567892',
          role: 'Employee',
          department: 'Design',
          jobTitle: 'UI/UX Designer',
          manager: 'Lisa Anderson',
          location: 'San Francisco',
          dateOfBirth: '1992-03-10',
          gender: 'Male',
          maritalStatus: 'Single',
          address: '789 Design Lane, San Francisco, CA 94102',
          nationality: 'American',
          personalEmail: 'mike.d@personal.com',
          dateOfJoining: '2021-01-10',
          bankAccount: '****9012',
          bankName: 'Wells Fargo',
          ifscCode: 'WELL0009012',
          panNumber: 'KLMNO9012P',
          uanNumber: 'UAN456789123',
          about: 'Creative designer passionate about user experience and interface design.',
          skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
          certifications: ['Google UX Design', 'Adobe Certified'],
          interests: 'Art, Music, Travel'
        },
        '4': {
          _id: '4',
          employeeId: 'EMP004',
          name: 'Emily Brown',
          email: 'emily.brown@worksphere.com',
          phone: '+1234567893',
          role: 'Admin',
          department: 'Administration',
          jobTitle: 'CEO',
          manager: 'Board of Directors',
          location: 'New York',
          dateOfBirth: '1985-11-30',
          gender: 'Female',
          maritalStatus: 'Married',
          address: '321 Executive Plaza, New York, NY 10003',
          nationality: 'American',
          personalEmail: 'emily.b@personal.com',
          dateOfJoining: '2018-01-01',
          bankAccount: '****3456',
          bankName: 'Citibank',
          ifscCode: 'CITI0003456',
          panNumber: 'QRSTU3456V',
          uanNumber: 'UAN789123456',
          about: 'Visionary leader with extensive experience in business management.',
          skills: ['Leadership', 'Strategic Planning', 'Business Development'],
          certifications: ['MBA', 'Executive Leadership'],
          interests: 'Business Strategy, Golf, Philanthropy'
        },
        '5': {
          _id: '5',
          employeeId: 'EMP005',
          name: 'David Wilson',
          email: 'david.wilson@worksphere.com',
          phone: '+1234567894',
          role: 'Employee',
          department: 'Engineering',
          jobTitle: 'DevOps Engineer',
          manager: 'Sarah Johnson',
          location: 'Seattle',
          dateOfBirth: '1991-07-18',
          gender: 'Male',
          maritalStatus: 'Single',
          address: '555 Cloud Street, Seattle, WA 98101',
          nationality: 'American',
          personalEmail: 'david.w@personal.com',
          dateOfJoining: '2020-09-01',
          bankAccount: '****7890',
          bankName: 'US Bank',
          ifscCode: 'USBN0007890',
          panNumber: 'VWXYZ7890A',
          uanNumber: 'UAN321654987',
          about: 'DevOps specialist with focus on cloud infrastructure and automation.',
          skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
          certifications: ['AWS Solutions Architect', 'Kubernetes Admin'],
          interests: 'Cloud Technology, Gaming, Cycling'
        }
      };

      // Use the id from URL params, or current user's id
      const targetUserId = id || user?.id || '1';
      const userData = dummyUsers[targetUserId] || dummyUsers['1'];
      
      setProfile(userData);
      setFormData({
        phone: userData.phone || '',
        about: userData.about || '',
        skills: userData.skills || [],
        certifications: userData.certifications || [],
        interests: userData.interests || ''
      });
      setPrivateInfoData({
        dateOfBirth: userData.dateOfBirth || '',
        address: userData.address || '',
        nationality: userData.nationality || '',
        personalEmail: userData.personalEmail || '',
        gender: userData.gender || '',
        maritalStatus: userData.maritalStatus || '',
        dateOfJoining: userData.dateOfJoining || '',
        bankAccount: userData.bankAccount || '',
        bankName: userData.bankName || '',
        ifscCode: userData.ifscCode || '',
        panNumber: userData.panNumber || '',
        uanNumber: userData.uanNumber || ''
      });

      /* Uncomment when backend is ready
      const response = await employeeAPI.getProfile();
      
      if (response.success) {
        const userData = response.data.user;
        setProfile(userData);
        setFormData({
          phone: userData.phone || '',
          about: userData.about || '',
          skills: userData.skills || [],
          certifications: userData.certifications || [],
          interests: userData.interests || ''
        });
        setPrivateInfoData({
          dateOfBirth: userData.dateOfBirth || '',
          address: userData.address || '',
          nationality: userData.nationality || '',
          personalEmail: userData.personalEmail || '',
          gender: userData.gender || '',
          maritalStatus: userData.maritalStatus || '',
          dateOfJoining: userData.dateOfJoining || '',
          bankAccount: userData.bankAccount || '',
          bankName: userData.bankName || '',
          ifscCode: userData.ifscCode || '',
          panNumber: userData.panNumber || '',
          uanNumber: userData.uanNumber || ''
        });
      }
      */
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const fetchSalary = async () => {
    try {
      setLoadingSalary(true);
      const employeeId = id || user?.id || '1'; // Use URL param ID or current user's ID
      
      // Dummy salary data mapped by employee ID
      const dummySalaries = {
        '1': {
          employeeId: '1',
          monthlyWage: 75000,
          yearlyWage: 900000,
          workingDays: 22,
          components: [
            { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 37500 },
            { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 18750 },
            { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 1000 },
            { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 6247.5 },
            { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 6697.5 },
            { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 4805 }
          ],
          deductions: {
            employeePF: { percentage: 12, amount: 9000 },
            employerPF: { percentage: 12, amount: 9000 },
            professionalTax: { amount: 200 }
          },
          grossSalary: 75000,
          totalDeductions: 9200,
          netSalary: 65800,
          annualCTC: 1008000
        },
        '2': {
          employeeId: '2',
          monthlyWage: 65000,
          yearlyWage: 780000,
          workingDays: 22,
          components: [
            { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 32500 },
            { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 16250 },
            { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 1000 },
            { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 5414.5 },
            { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 5804.5 },
            { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 4031 }
          ],
          deductions: {
            employeePF: { percentage: 12, amount: 7800 },
            employerPF: { percentage: 12, amount: 7800 },
            professionalTax: { amount: 200 }
          },
          grossSalary: 65000,
          totalDeductions: 8000,
          netSalary: 57000,
          annualCTC: 873600
        },
        '3': {
          employeeId: '3',
          monthlyWage: 68000,
          yearlyWage: 816000,
          workingDays: 22,
          components: [
            { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 34000 },
            { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 17000 },
            { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 1000 },
            { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 5664.4 },
            { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 6072.4 },
            { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 4263.2 }
          ],
          deductions: {
            employeePF: { percentage: 12, amount: 8160 },
            employerPF: { percentage: 12, amount: 8160 },
            professionalTax: { amount: 200 }
          },
          grossSalary: 68000,
          totalDeductions: 8360,
          netSalary: 59640,
          annualCTC: 913920
        },
        '4': {
          employeeId: '4',
          monthlyWage: 120000,
          yearlyWage: 1440000,
          workingDays: 22,
          components: [
            { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 60000 },
            { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 30000 },
            { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 1000 },
            { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 9996 },
            { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 10716 },
            { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 8288 }
          ],
          deductions: {
            employeePF: { percentage: 12, amount: 14400 },
            employerPF: { percentage: 12, amount: 14400 },
            professionalTax: { amount: 200 }
          },
          grossSalary: 120000,
          totalDeductions: 14600,
          netSalary: 105400,
          annualCTC: 1612800
        },
        '5': {
          employeeId: '5',
          monthlyWage: 72000,
          yearlyWage: 864000,
          workingDays: 22,
          components: [
            { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 36000 },
            { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 18000 },
            { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 1000 },
            { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 5997.6 },
            { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 6429.6 },
            { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 4572.8 }
          ],
          deductions: {
            employeePF: { percentage: 12, amount: 8640 },
            employerPF: { percentage: 12, amount: 8640 },
            professionalTax: { amount: 200 }
          },
          grossSalary: 72000,
          totalDeductions: 8840,
          netSalary: 63160,
          annualCTC: 969600
        }
      };

      const salaryData = dummySalaries[employeeId] || dummySalaries['1'];
      setSalary(salaryData);
      setNewWage(salaryData.monthlyWage.toString());
      
      /* Uncomment when backend is ready
      const response = await salaryService.getSalaryByEmployeeId(employeeId);
      
      if (response.success) {
        setSalary(response.data.salary);
        setNewWage(response.data.salary.monthlyWage.toString());
      }
      */
    } catch (err) {
      console.error('Error fetching salary:', err);
      if (err.response?.status === 403) {
        setError('You do not have permission to view salary information');
      } else if (err.response?.status === 404) {
        setSalary(null);
      } else {
        setError('Failed to load salary information');
      }
    } finally {
      setLoadingSalary(false);
    }
  };

  const handleUpdateWage = async () => {
    try {
      const employeeId = id || user.id;
      const wageValue = parseFloat(newWage);
      
      if (isNaN(wageValue) || wageValue <= 0) {
        setError('Please enter a valid wage amount');
        return;
      }

      // For demo: Calculate locally
      const updatedSalary = calculateSalaryComponents(wageValue);
      setSalary(updatedSalary);
      setEditingWage(false);
      setSuccess('Wage updated successfully');
      setTimeout(() => setSuccess(''), 3000);

      /* Uncomment when backend is ready
      const response = await salaryService.updateMonthlyWage(employeeId, wageValue);
      
      if (response.success) {
        setSalary(response.data.salary);
        setEditingWage(false);
        setSuccess('Wage updated successfully');
        setTimeout(() => setSuccess(''), 3000);
      }
      */
    } catch (err) {
      console.error('Error updating wage:', err);
      setError(err.response?.data?.message || 'Failed to update wage');
    }
  };

  // Calculate salary components based on monthly wage
  const calculateSalaryComponents = (monthlyWage) => {
    // Calculate components based on rules
    const basicSalary = monthlyWage * 0.5; // 50% of wage
    const hra = basicSalary * 0.5; // 50% of basic
    const standardAllowance = 1500; // Fixed
    const performanceBonus = monthlyWage * 0.0833; // 8.33% of wage
    const lta = monthlyWage * 0.0893; // 8.93% of wage
    
    // Calculate total of all components except fixed allowance
    const totalOtherComponents = basicSalary + hra + standardAllowance + performanceBonus + lta;
    const fixedAllowance = monthlyWage - totalOtherComponents;

    // Calculate deductions
    const employeePF = monthlyWage * 0.12; // 12%
    const employerPF = monthlyWage * 0.12; // 12%
    const professionalTax = 200; // Fixed

    const totalDeductions = employeePF + professionalTax;
    const grossSalary = monthlyWage;
    const netSalary = grossSalary - totalDeductions;
    const annualCTC = (grossSalary * 12) + (employerPF * 12);

    return {
      monthlyWage: monthlyWage,
      yearlyWage: monthlyWage * 12,
      wageType: 'FIXED',
      workingDays: 22,
      breakTime: '1 hour',
      components: [
        {
          name: 'Basic Salary',
          calculationType: 'PERCENTAGE',
          value: 50,
          calculatedAmount: Math.round(basicSalary)
        },
        {
          name: 'House Rent Allowance',
          calculationType: 'PERCENTAGE_OF_BASIC',
          value: 50,
          calculatedAmount: Math.round(hra)
        },
        {
          name: 'Standard Allowance',
          calculationType: 'FIXED_AMOUNT',
          value: standardAllowance,
          calculatedAmount: standardAllowance
        },
        {
          name: 'Performance Bonus',
          calculationType: 'PERCENTAGE',
          value: 8.33,
          calculatedAmount: Math.round(performanceBonus)
        },
        {
          name: 'Leave Travel Allowance',
          calculationType: 'PERCENTAGE',
          value: 8.93,
          calculatedAmount: Math.round(lta)
        },
        {
          name: 'Fixed Allowance',
          calculationType: 'AUTO',
          value: 0,
          calculatedAmount: Math.round(fixedAllowance)
        }
      ],
      deductions: {
        employeePF: { percentage: 12, amount: Math.round(employeePF) },
        employerPF: { percentage: 12, amount: Math.round(employerPF) },
        professionalTax: { amount: professionalTax }
      },
      grossSalary: Math.round(grossSalary),
      totalDeductions: Math.round(totalDeductions),
      netSalary: Math.round(netSalary),
      annualCTC: Math.round(annualCTC)
    };
  };

  const handleEdit = (section) => {
    setEditingSection(section);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setEditingSection(null);
    // Reset to profile data
    if (profile) {
      setFormData({
        phone: profile.phone || '',
        about: profile.about || '',
        skills: profile.skills || [],
        certifications: profile.certifications || [],
        interests: profile.interests || ''
      });
    }
  };

  const handleSave = async (section) => {
    try {
      const updateData = { [section]: formData[section] };
      const response = await employeeAPI.updateProfile(updateData);
      
      if (response.success) {
        setProfile(response.data.user);
        setSuccess(`✓ ${section.charAt(0).toUpperCase() + section.slice(1)} updated successfully!`);
        setEditingSection(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || `Failed to update ${section}`);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleArrayAdd = (field, value) => {
    if (value && value.trim()) {
      setFormData({
        ...formData,
        [field]: [...formData[field], value.trim()]
      });
    }
  };

  const handleArrayRemove = (field, index) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index)
    });
  };

  const handleEditPrivateInfo = () => {
    setEditingPrivateInfo(true);
    setError('');
    setSuccess('');
  };

  const handleCancelPrivateInfo = () => {
    setEditingPrivateInfo(false);
    if (profile) {
      setPrivateInfoData({
        dateOfBirth: profile.dateOfBirth || '',
        address: profile.address || '',
        nationality: profile.nationality || '',
        personalEmail: profile.personalEmail || '',
        gender: profile.gender || '',
        maritalStatus: profile.maritalStatus || '',
        dateOfJoining: profile.dateOfJoining || '',
        bankAccount: profile.bankAccount || '',
        bankName: profile.bankName || '',
        ifscCode: profile.ifscCode || '',
        panNumber: profile.panNumber || '',
        uanNumber: profile.uanNumber || ''
      });
    }
  };

  const handleSavePrivateInfo = async () => {
    try {
      const response = await employeeAPI.updateProfile(privateInfoData);
      
      if (response.success) {
        setProfile(response.data.user);
        setSuccess('✓ Private information updated successfully!');
        setEditingPrivateInfo(false);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update private information');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ fontSize: '24px', color: '#0d7377' }}>Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="employee-dashboard-container">
      {/* Top Navigation Bar */}
      <nav className="top-navbar">
        <div className="navbar-left">
          <div className="brand-logo">
            <FaUsers size={30} />
          </div>
          <div className="brand-info">
            <h1 className="brand-title">WorkSphere</h1>
            <p className="brand-subtitle">HRMS Platform</p>
          </div>
        </div>
        
        <div className="navbar-right">
          <button className="notification-btn">
            <FaBell size={20} />
          </button>
          <div className="user-profile-menu" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
            <div className="user-avatar-nav">{user?.name?.charAt(0)?.toUpperCase()}</div>
            <div className="user-info-nav">
              <p className="user-name-nav">{user?.name}</p>
              <p className="user-role-nav">{user?.role}</p>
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
        <button className="tab-btn" onClick={() => navigate('/employee/dashboard')}>Employees</button>
        <button className="tab-btn" onClick={() => navigate('/employee/attendance')}>Attendance</button>
        <button className="tab-btn" onClick={() => navigate('/employee/timeoff')}>Time Off</button>
      </div>

      {/* Main Content */}
      <div className="dashboard-main-content" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {error && <div className="error-alert">❌ {error}</div>}
        {success && <div className="success-alert">✓ {success}</div>}

        <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px', color: '#1a202c' }}>My Profile</h2>

        {/* Profile Header Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #ff6b9d 0%, #c06cd8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '40px',
                fontWeight: '700'
              }}>
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <button style={{
                position: 'absolute',
                bottom: '0',
                right: '0',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'white',
                border: '2px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#0d7377'
              }}>
                <FaEdit size={14} />
              </button>
            </div>

            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {/* Left Column */}
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0', color: '#1a202c' }}>
                  {profile?.name}  <FaEdit size={16} style={{ color: '#718096', cursor: 'pointer' }} />
                </h3>
                <p style={{ fontSize: '16px', color: '#0d7377', margin: '0 0 24px 0', fontWeight: '600' }}>
                  {profile?.jobTitle || 'Senior Software Engineer'}
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Login ID</p>
                    <p style={{ fontSize: '14px', color: '#1a202c', margin: 0, fontWeight: '600' }}>
                      {profile?.employeeId || 'EMP001'}
                    </p>
                  </div>
                  
                  <div>
                    <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Email</p>
                    <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>
                      ✉️ {profile?.email}
                    </p>
                  </div>
                  
                  <div>
                    <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Mobile</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {editingSection === 'phone' ? (
                        <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                          <input
                            type="text"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            style={{
                              flex: 1,
                              padding: '8px 12px',
                              border: '1px solid #e2e8f0',
                              borderRadius: '4px',
                              fontSize: '14px'
                            }}
                          />
                          <button onClick={() => handleSave('phone')} style={{
                            padding: '8px 16px',
                            background: '#0d7377',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Save</button>
                          <button onClick={handleCancel} style={{
                            padding: '8px 16px',
                            background: '#e2e8f0',
                            color: '#1a202c',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Cancel</button>
                        </div>
                      ) : (
                        <>
                          <span style={{ fontSize: '14px', color: '#1a202c' }}>
                            📞 {profile?.phone || formData.phone}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Company</p>
                  <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>
                    🏢 {profile?.companyName || 'Tech Solutions Inc.'}
                  </p>
                </div>
                
                <div>
                  <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Department</p>
                  <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>
                    🏢 {profile?.department || 'Engineering'}
                  </p>
                </div>
                
                <div>
                  <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Manager</p>
                  <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>
                    👤 {profile?.manager || 'Sarah Johnson'}
                  </p>
                </div>
                
                <div>
                  <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 4px 0' }}>Location</p>
                  <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>
                    📍 {profile?.location || 'New York, USA'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs for Resume/Private Info/Salary */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <div style={{ borderBottom: '2px solid #e2e8f0', padding: '0 32px', display: 'flex', gap: '32px' }}>
            <button onClick={() => setActiveTab('resume')} style={{
              padding: '16px 0',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'resume' ? '3px solid #0d7377' : '3px solid transparent',
              color: activeTab === 'resume' ? '#0d7377' : '#718096',
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '-2px',
              fontSize: '15px'
            }}>
              Resume
            </button>
            <button onClick={() => setActiveTab('private')} style={{
              padding: '16px 0',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'private' ? '3px solid #0d7377' : '3px solid transparent',
              color: activeTab === 'private' ? '#0d7377' : '#718096',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '15px'
            }}>
              Private Info
            </button>
            <button onClick={() => setActiveTab('salary')} style={{
              padding: '16px 0',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'salary' ? '3px solid #0d7377' : '3px solid transparent',
              color: activeTab === 'salary' ? '#0d7377' : '#718096',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '15px'
            }}>
              Salary Info
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            {/* Resume Tab Content */}
            {activeTab === 'resume' && (
              <>
            {/* About Section */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>About</h4>
                {editingSection !== 'about' && (
                  <button onClick={() => handleEdit('about')} style={{
                    padding: '4px 8px',
                    background: 'transparent',
                    border: 'none',
                    color: '#0d7377',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '14px'
                  }}>
                    <FaEdit /> Edit
                  </button>
                )}
              </div>
              {editingSection === 'about' ? (
                <div>
                  <textarea
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '14px',
                      resize: 'vertical',
                      fontFamily: 'inherit'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button onClick={() => handleSave('about')} style={{
                      padding: '8px 16px',
                      background: '#0d7377',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}>Save</button>
                    <button onClick={handleCancel} style={{
                      padding: '8px 16px',
                      background: '#e2e8f0',
                      color: '#1a202c',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}>Cancel</button>
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: '14px', color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
                  {formData.about}
                </p>
              )}
            </div>

            {/* Two Column Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              {/* Left Column - Skills */}
              <div>
                <div style={{ marginBottom: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Skills</h4>
                    {editingSection !== 'skills' && (
                      <button onClick={() => handleEdit('skills')} style={{
                        padding: '4px 8px',
                        background: 'transparent',
                        border: 'none',
                        color: '#0d7377',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}>
                        + Add Skills
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {formData.skills.map((skill, index) => (
                      <div key={index} style={{
                        padding: '10px 12px',
                        background: '#f7fafc',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#1a202c',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span>{skill}</span>
                        {editingSection === 'skills' && (
                          <button onClick={() => handleArrayRemove('skills', index)} style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#e53e3e',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex'
                          }}>
                            <FaTimes size={12} />
                          </button>
                        )}
                      </div>
                    ))}
                    {editingSection === 'skills' && (
                      <>
                        <input
                          type="text"
                          placeholder="Type skill and press Enter"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleArrayAdd('skills', e.target.value);
                              e.target.value = '';
                            }
                          }}
                          style={{
                            padding: '10px 12px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button onClick={() => handleSave('skills')} style={{
                            padding: '8px 16px',
                            background: '#0d7377',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Save</button>
                          <button onClick={handleCancel} style={{
                            padding: '8px 16px',
                            background: '#e2e8f0',
                            color: '#1a202c',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Cancel</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* What I love about my job */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>What I love about my job</h4>
                    <button style={{
                      padding: '4px 8px',
                      background: 'transparent',
                      border: 'none',
                      color: '#0d7377',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '14px'
                    }}>
                      <FaEdit /> Edit
                    </button>
                  </div>
                  <p style={{ fontSize: '14px', color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
                    Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                  </p>
                </div>
              </div>

              {/* Right Column - Certifications */}
              <div>
                <div style={{ marginBottom: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Certification</h4>
                    {editingSection !== 'certifications' && (
                      <button onClick={() => handleEdit('certifications')} style={{
                        padding: '4px 8px',
                        background: 'transparent',
                        border: 'none',
                        color: '#0d7377',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}>
                        + Add Certification
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {formData.certifications.map((cert, index) => (
                      <div key={index} style={{
                        padding: '10px 12px',
                        background: '#f7fafc',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#1a202c',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span>{cert}</span>
                        {editingSection === 'certifications' && (
                          <button onClick={() => handleArrayRemove('certifications', index)} style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#e53e3e',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex'
                          }}>
                            <FaTimes size={12} />
                          </button>
                        )}
                      </div>
                    ))}
                    {editingSection === 'certifications' && (
                      <>
                        <input
                          type="text"
                          placeholder="Type certification and press Enter"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleArrayAdd('certifications', e.target.value);
                              e.target.value = '';
                            }
                          }}
                          style={{
                            padding: '10px 12px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button onClick={() => handleSave('certifications')} style={{
                            padding: '8px 16px',
                            background: '#0d7377',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Save</button>
                          <button onClick={handleCancel} style={{
                            padding: '8px 16px',
                            background: '#e2e8f0',
                            color: '#1a202c',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}>Cancel</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* My interests and hobbies */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>My interests and hobbies</h4>
                    {editingSection !== 'interests' && (
                      <button onClick={() => handleEdit('interests')} style={{
                        padding: '4px 8px',
                        background: 'transparent',
                        border: 'none',
                        color: '#0d7377',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '14px'
                      }}>
                        <FaEdit /> Edit
                      </button>
                    )}
                  </div>
                  {editingSection === 'interests' ? (
                    <div>
                      <textarea
                        value={formData.interests}
                        onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                        rows={3}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          fontSize: '14px',
                          resize: 'vertical',
                          fontFamily: 'inherit'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button onClick={() => handleSave('interests')} style={{
                          padding: '8px 16px',
                          background: '#0d7377',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '14px'
                        }}>Save</button>
                        <button onClick={handleCancel} style={{
                          padding: '8px 16px',
                          background: '#e2e8f0',
                          color: '#1a202c',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '14px'
                        }}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p style={{ fontSize: '14px', color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
                      {formData.interests}
                    </p>
                  )}
                </div>
              </div>
            </div>
              </>
            )}

            {/* Private Info Tab Content */}
            {activeTab === 'private' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
                  {!editingPrivateInfo ? (
                    <button onClick={handleEditPrivateInfo} style={{
                      padding: '10px 20px',
                      background: '#0d7377',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <FaEdit /> Edit Private Info
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button onClick={handleSavePrivateInfo} style={{
                        padding: '10px 20px',
                        background: '#0d7377',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Save Changes
                      </button>
                      <button onClick={handleCancelPrivateInfo} style={{
                        padding: '10px 20px',
                        background: '#e2e8f0',
                        color: '#1a202c',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                {/* Personal Information */}
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', color: '#1a202c' }}>Personal Information</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Date of Birth</p>
                      {editingPrivateInfo ? (
                        <input
                          type="date"
                          value={privateInfoData.dateOfBirth}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, dateOfBirth: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.dateOfBirth ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.dateOfBirth || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Residing Address</p>
                      {editingPrivateInfo ? (
                        <textarea
                          value={privateInfoData.address}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, address: e.target.value })}
                          rows={2}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.address ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.address || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Nationality</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.nationality}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, nationality: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.nationality ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.nationality || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Personal Email</p>
                      {editingPrivateInfo ? (
                        <input
                          type="email"
                          value={privateInfoData.personalEmail}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, personalEmail: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.personalEmail ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.personalEmail || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Gender</p>
                      {editingPrivateInfo ? (
                        <select
                          value={privateInfoData.gender}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, gender: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px',
                            background: 'white'
                          }}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.gender ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.gender || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Marital Status</p>
                      {editingPrivateInfo ? (
                        <select
                          value={privateInfoData.maritalStatus}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, maritalStatus: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px',
                            background: 'white'
                          }}
                        >
                          <option value="">Select Status</option>
                          <option value="Single">Single</option>
                          <option value="Married">Married</option>
                          <option value="Divorced">Divorced</option>
                          <option value="Widowed">Widowed</option>
                        </select>
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.maritalStatus ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.maritalStatus || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Date of Joining</p>
                      {editingPrivateInfo ? (
                        <input
                          type="date"
                          value={privateInfoData.dateOfJoining}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, dateOfJoining: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.dateOfJoining ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.dateOfJoining || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bank Details */}
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', color: '#1a202c' }}>Bank Details</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Account Number</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.bankAccount}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, bankAccount: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.bankAccount ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.bankAccount || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Bank Name</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.bankName}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, bankName: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.bankName ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.bankName || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>IFSC Code</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.ifscCode}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, ifscCode: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.ifscCode ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.ifscCode || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>PAN No</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.panNumber}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, panNumber: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.panNumber ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.panNumber || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>UAN NO</p>
                      {editingPrivateInfo ? (
                        <input
                          type="text"
                          value={privateInfoData.uanNumber}
                          onChange={(e) => setPrivateInfoData({ ...privateInfoData, uanNumber: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                      ) : (
                        <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                          <p style={{ fontSize: '14px', color: privateInfoData.uanNumber ? '#1a202c' : '#cbd5e0', margin: 0 }}>
                            {privateInfoData.uanNumber || 'Not provided'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', color: '#718096', margin: '0 0 8px 0', fontWeight: '600' }}>Emp Code</p>
                      <div style={{ padding: '12px 16px', background: '#f7fafc', borderRadius: '8px' }}>
                        <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>{profile?.employeeId || 'Not assigned'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </>
            )}

            {/* Salary Info Tab Content */}
            {activeTab === 'salary' && (
              <div style={{ padding: '30px' }}>
                {loadingSalary ? (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#718096' }}>
                    Loading salary information...
                  </div>
                ) : !salary ? (
                  <div style={{ textAlign: 'center', padding: '40px' }}>
                    <p style={{ fontSize: '16px', color: '#718096' }}>
                      No salary record found. {user.role === 'HR' ? 'Create a salary record to view details.' : 'Please contact HR.'}
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '30px' }}>
                    {/* Main Salary Details */}
                    <div style={{ flex: 2 }}>
                      {/* Wage Section */}
                      <div style={{ 
                        background: 'white', 
                        borderRadius: '12px', 
                        padding: '24px', 
                        marginBottom: '24px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0d7377', margin: 0 }}>
                            Monthly Wage
                          </h3>
                          {user.role === 'HR' && !editingWage && (
                            <button
                              onClick={() => setEditingWage(true)}
                              style={{
                                background: '#0d7377',
                                color: 'white',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}
                            >
                              Edit Wage
                            </button>
                          )}
                        </div>

                        {editingWage ? (
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <input
                              type="number"
                              value={newWage}
                              onChange={(e) => setNewWage(e.target.value)}
                              style={{
                                flex: 1,
                                padding: '10px 14px',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '16px'
                              }}
                              placeholder="Enter monthly wage"
                            />
                            <button
                              onClick={handleUpdateWage}
                              style={{
                                background: '#10b981',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setEditingWage(false);
                                setNewWage(salary.monthlyWage.toString());
                              }}
                              style={{
                                background: '#ef4444',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div style={{ fontSize: '32px', fontWeight: '700', color: '#111827' }}>
                            ₹{salary.monthlyWage.toLocaleString('en-IN')}
                          </div>
                        )}

                        <div style={{ marginTop: '12px', color: '#6b7280', fontSize: '14px' }}>
                          Annual: ₹{salary.yearlyWage.toLocaleString('en-IN')} | Working Days: {salary.workingDays}/month
                        </div>
                      </div>

                      {/* Salary Components */}
                      <div style={{ 
                        background: 'white', 
                        borderRadius: '12px', 
                        padding: '24px', 
                        marginBottom: '24px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0d7377', marginBottom: '20px' }}>
                          Salary Components
                        </h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          {salary.components.map((component, index) => (
                            <div 
                              key={index}
                              style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                padding: '16px',
                                background: '#f9fafb',
                                borderRadius: '8px',
                                border: '1px solid #e5e7eb'
                              }}
                            >
                              <div>
                                <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                                  {component.name}
                                </div>
                                <div style={{ fontSize: '13px', color: '#6b7280' }}>
                                  {component.calculationType === 'PERCENTAGE' && `${component.value}% of Monthly Wage`}
                                  {component.calculationType === 'PERCENTAGE_OF_BASIC' && `${component.value}% of Basic Salary`}
                                  {component.calculationType === 'FIXED_AMOUNT' && `Fixed Amount`}
                                </div>
                              </div>
                              <div style={{ fontSize: '18px', fontWeight: '700', color: '#0d7377' }}>
                                ₹{component.calculatedAmount.toLocaleString('en-IN')}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Deductions */}
                      <div style={{ 
                        background: 'white', 
                        borderRadius: '12px', 
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0d7377', marginBottom: '20px' }}>
                          Deductions
                        </h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div 
                            style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              alignItems: 'center',
                              padding: '16px',
                              background: '#fef2f2',
                              borderRadius: '8px',
                              border: '1px solid #fecaca'
                            }}
                          >
                            <div>
                              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                                Employee PF Contribution
                              </div>
                              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                                {salary.deductions.employeePF.percentage}% of Gross Salary
                              </div>
                            </div>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#dc2626' }}>
                              -₹{salary.deductions.employeePF.amount.toLocaleString('en-IN')}
                            </div>
                          </div>

                          <div 
                            style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              alignItems: 'center',
                              padding: '16px',
                              background: '#fef2f2',
                              borderRadius: '8px',
                              border: '1px solid #fecaca'
                            }}
                          >
                            <div>
                              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                                Professional Tax
                              </div>
                              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                                Fixed Monthly Deduction
                              </div>
                            </div>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#dc2626' }}>
                              -₹{salary.deductions.professionalTax.amount.toLocaleString('en-IN')}
                            </div>
                          </div>

                          <div 
                            style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              alignItems: 'center',
                              padding: '16px',
                              background: '#f0fdf4',
                              borderRadius: '8px',
                              border: '1px solid #bbf7d0'
                            }}
                          >
                            <div>
                              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                                Employer PF Contribution
                              </div>
                              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                                {salary.deductions.employerPF.percentage}% of Gross Salary (Company Contribution)
                              </div>
                            </div>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#10b981' }}>
                              +₹{salary.deductions.employerPF.amount.toLocaleString('en-IN')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Summary Sidebar */}
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        background: 'linear-gradient(135deg, #0d7377 0%, #14b8a6 100%)',
                        borderRadius: '12px', 
                        padding: '24px',
                        color: 'white',
                        position: 'sticky',
                        top: '20px'
                      }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', color: 'white' }}>
                          Salary Summary
                        </h3>

                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Gross Salary</div>
                          <div style={{ fontSize: '24px', fontWeight: '700' }}>
                            ₹{salary.grossSalary.toLocaleString('en-IN')}
                          </div>
                        </div>

                        <div style={{ 
                          height: '1px', 
                          background: 'rgba(255,255,255,0.3)', 
                          margin: '20px 0' 
                        }} />

                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Total Deductions</div>
                          <div style={{ fontSize: '20px', fontWeight: '700' }}>
                            -₹{salary.totalDeductions.toLocaleString('en-IN')}
                          </div>
                        </div>

                        <div style={{ 
                          height: '1px', 
                          background: 'rgba(255,255,255,0.3)', 
                          margin: '20px 0' 
                        }} />

                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Net Salary (Take Home)</div>
                          <div style={{ fontSize: '28px', fontWeight: '700' }}>
                            ₹{salary.netSalary.toLocaleString('en-IN')}
                          </div>
                          <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>
                            per month
                          </div>
                        </div>

                        <div style={{ 
                          height: '1px', 
                          background: 'rgba(255,255,255,0.3)', 
                          margin: '20px 0' 
                        }} />

                        <div>
                          <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Annual CTC</div>
                          <div style={{ fontSize: '24px', fontWeight: '700' }}>
                            ₹{salary.annualCTC.toLocaleString('en-IN')}
                          </div>
                          <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>
                            (Includes employer contributions)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <div style={{
                    background: '#fee',
                    color: '#c33',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    marginTop: '16px',
                    fontSize: '14px'
                  }}>
                    {error}
                  </div>
                )}

                {success && (
                  <div style={{
                    background: '#d4f4dd',
                    color: '#0d7377',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    marginTop: '16px',
                    fontSize: '14px'
                  }}>
                    {success}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
