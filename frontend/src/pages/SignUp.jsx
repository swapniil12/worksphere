import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaEye, FaEyeSlash, FaCheckCircle } from 'react-icons/fa';
import '../styles/Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    employeeId: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    if (!formData.employeeId || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    const result = await signup(formData);

    if (result.success) {
      // Redirect to login page after successful activation
      navigate('/login', { 
        state: { 
          message: 'Account activated successfully! Please sign in to continue.',
          email: formData.email 
        } 
      });
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="logo">
            <FaUsers size={40} />
          </div>
          <h1>Activate Your Account</h1>
          <p>
            Welcome to WorkSphere! Your HR team has created an account for you.
            Please activate your account to get started.
          </p>
          <div className="feature-showcase">
            <div className="feature-card">
              <div className="feature-icon">
                <FaCheckCircle style={{ color: '#10b981' }} />
              </div>
              <span>Secure Access</span>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <span>Time Tracking</span>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <span>Leave Management</span>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <span>Payroll Access</span>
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
            <FaCheckCircle size={50} style={{ color: '#10b981' }} />
          </div>

          <h2>Activate Account</h2>
          <p className="auth-subtitle">
            Enter your Employee ID and email provided by HR to activate your account
          </p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="employeeId">Employee ID</label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                placeholder="Enter Employee ID (e.g., EMP0001)"
                value={formData.employeeId}
                onChange={handleChange}
                required
                style={{ textTransform: 'uppercase' }}
              />
              <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                Use the Employee ID provided by your HR team
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your company email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                Must match the email registered by HR
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="password">New Password</label>
              <div className="input-with-icon">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Create a strong password"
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
              <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                Minimum 8 characters
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-with-icon">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="eye-icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div style={{ 
              background: '#f0f9ff', 
              border: '1px solid #bfdbfe', 
              borderRadius: '8px', 
              padding: '12px 16px', 
              marginBottom: '20px' 
            }}>
              <p style={{ margin: 0, fontSize: '13px', color: '#1e40af' }}>
                ℹ️ <strong>Note:</strong> You can only activate an account that has been created by your HR team. 
                If you don't have an Employee ID, please contact HR.
              </p>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Activating Account...' : 'Activate Account'}
            </button>
          </form>

          <div className="auth-link">
            <p>
              Already activated? <Link to="/login">Sign In →</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
