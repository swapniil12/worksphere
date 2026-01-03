import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: '#f7fafc'
    }}>
      <div style={{ 
        textAlign: 'center', 
        padding: '60px',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        maxWidth: '500px'
      }}>
        <div style={{ 
          fontSize: '80px', 
          marginBottom: '20px',
          color: '#e53e3e'
        }}>
          🚫
        </div>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: '700', 
          color: '#1a202c',
          marginBottom: '16px'
        }}>
          Access Denied
        </h1>
        <p style={{ 
          color: '#718096', 
          fontSize: '16px',
          marginBottom: '32px'
        }}>
          You don't have permission to access this page.
        </p>
        <button 
          onClick={() => navigate(-1)}
          style={{
            padding: '14px 32px',
            background: 'linear-gradient(135deg, #0d7377 0%, #14a19f 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
