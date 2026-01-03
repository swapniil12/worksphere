import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    emailOrLoginId: location.state?.email || '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(location.state?.message || '');
  const [loading, setLoading] = useState(false);

  // Clear success message after 5 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.emailOrLoginId || !formData.password) {
      setError('Login ID/Email and password are required');
      return;
    }

    setLoading(true);

    // Determine if input is email or loginId
    const isEmail = formData.emailOrLoginId.includes('@');
    const credentials = {
      password: formData.password,
      ...(isEmail ? { email: formData.emailOrLoginId } : { loginId: formData.emailOrLoginId })
    };

    const result = await login(credentials);

    if (result.success) {
      // Check if temporary password needs to be changed
      if (result.data.user.isTemporaryPassword) {
        setSuccessMessage('Please change your temporary password');
        // TODO: Navigate to password change page
        navigate('/change-password', { 
          state: { 
            isFirstLogin: true,
            message: 'You are using a temporary password. Please change it to continue.' 
          } 
        });
        setLoading(false);
        return;
      }

      // Redirect based on role
      const role = result.data.user.role;
      if (role === 'Employee') {
        navigate('/employee/dashboard');
      } else if (role === 'HR') {
        navigate('/hr/dashboard');
      } else if (role === 'Admin') {
        navigate('/admin/dashboard');
      }
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const handleOAuthLogin = (provider) => {
    // TODO: Implement OAuth login
    console.log(`Login with ${provider}`);
    alert(`${provider} login will be implemented in future releases`);
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="logo">
            <FaUsers size={40} />
          </div>
          <h1>Streamline Your HR Operations</h1>
          <p>
            Manage your workforce efficiently with our integrated platform for
            payroll, attendance, and employee management
          </p>
          <div className="dashboard-preview">
            <div className="preview-card">
              <div className="preview-header">
                <div className="preview-icon">
                  <FaUsers />
                </div>
                <span>Employee Dashboard</span>
              </div>
              <div className="preview-stats">
                <div className="stat-item">
                  <span className="stat-label">Total Employees</span>
                  <span className="stat-value">248</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">On Leave Today</span>
                  <span className="stat-value">12</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Pending Approvals</span>
                  <span className="stat-value">8</span>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>
            <div className="feature-tags">
              <span className="tag">⏰ Time Tracking</span>
              <span className="tag">📅 Calendar</span>
              <span className="tag">💰 Payroll</span>
              <span className="tag">🎯 Recruitment</span>
              <span className="tag">✨ Benefits</span>
            </div>
          </div>
        </div>
        <div className="auth-footer">
          <p>© 2026 HR Management System</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-icon">
            <FaUsers size={50} />
          </div>

          <h2>Login to HR Portal</h2>
          <p className="auth-subtitle">
            Manage your team with intelligent automation and streamlined workflows
          </p>

          {successMessage && <div className="success-message">{successMessage}</div>}
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="emailOrLoginId">Login ID or Email</label>
              <input
                type="text"
                id="emailOrLoginId"
                name="emailOrLoginId"
                placeholder="Enter your Login ID or Email"
                value={formData.emailOrLoginId}
                onChange={handleChange}
                required
              />
              <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                You can use either your Login ID (e.g., WSJA20200001) or Email
              </small>
            </div>

            <div className="form-group">
              <div className="label-with-link">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>
              <div className="input-with-icon">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="oauth-buttons">
            <button
              type="button"
              className="oauth-btn"
              onClick={() => handleOAuthLogin('Google')}
            >
              <FcGoogle size={20} />
              <span>Google</span>
            </button>
            <button
              type="button"
              className="oauth-btn"
              onClick={() => handleOAuthLogin('GitHub')}
            >
              <FaGithub size={20} />
              <span>GitHub</span>
            </button>
          </div>

          <div className="auth-link">
            <p style={{ textAlign: 'center', color: '#6b7280' }}>
              New employee? Your HR team will create your account and send you login credentials.
            </p>
          </div>

          <div className="terms-text">
            <p>
              By signing in, you agree to our{' '}
              <a href="/terms">Terms & Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
