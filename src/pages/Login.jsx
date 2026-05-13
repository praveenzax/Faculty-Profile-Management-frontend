import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserShield, FaUserGraduate, FaGoogle, FaGithub, FaLaptopCode, FaNetworkWired, FaServer } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const { login, oauthLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (email && password) {
      const result = await login(email, password);
      if (!result.success) {
        setError(result.message);
      }
    }
  };

  const handleOAuth = async (provider) => {
    setError('');
    // Mock OAuth data since we don't have real Client IDs connected
    const mockEmail = `mock_${provider}@example.com`;
    const mockName = `Mock ${provider} User`;
    const mockId = `mock_id_${Math.random().toString(36).substr(2, 9)}`;
    const role = 'faculty'; // Defaulting to faculty for OAuth login in this mockup
    
    const result = await oauthLogin(provider, mockEmail, mockName, role, mockId);
    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light" style={{
      backgroundImage: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)' // Rich dark tech gradient
    }}>
      <div className="card shadow-lg border-0 rounded-4 glass-card" style={{ 
        maxWidth: '450px', 
        width: '100%', 
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center gap-3 mb-3 text-primary">
              <FaLaptopCode size={36} className="text-primary" />
              <FaNetworkWired size={36} className="text-info" />
              <FaServer size={36} className="text-primary" />
            </div>
            <h2 className="fw-bold mb-2" style={{ color: '#1a365d', fontSize: '1.75rem' }}>
              Faculty of Department of IT
            </h2>
            <p className="text-muted">Information Technology Department Portal</p>
          </div>

          {error && <div className="alert alert-danger p-2 text-center">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Email address</label>
              <input 
                type="email" 
                className="form-control form-control-lg bg-light border-0 px-4" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ borderRadius: '10px' }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-secondary">Password</label>
              <input 
                type="password" 
                className="form-control form-control-lg bg-light border-0 px-4" 
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ borderRadius: '10px' }}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100 rounded-4 fw-bold gradient-bg-primary border-0 mt-2 py-3 shadow">
              Sign In
            </button>
          </form>

          <div className="d-flex align-items-center my-4">
            <hr className="flex-grow-1" />
            <span className="mx-3 text-muted">OR</span>
            <hr className="flex-grow-1" />
          </div>

          <div className="d-grid gap-2">
            <button type="button" onClick={() => handleOAuth('google')} className="btn btn-outline-danger w-100 rounded-4 py-2 d-flex align-items-center justify-content-center gap-2 transition-all">
              <FaGoogle size={18} /> Continue with Google
            </button>
            <button type="button" onClick={() => handleOAuth('github')} className="btn btn-outline-dark w-100 rounded-4 py-2 d-flex align-items-center justify-content-center gap-2 transition-all">
              <FaGithub size={18} /> Continue with GitHub
            </button>
          </div>


        </div>
      </div>
    </div>
  );
};

export default Login;
