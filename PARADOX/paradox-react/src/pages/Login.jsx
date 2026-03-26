// src/pages/Login.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';

const AuthContainer = styled.div`
  min-height: 100vh;
  display: flex;
  background: #0f172a;
  color: white;
  font-family: 'Inter', sans-serif;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const BrandSection = styled.div`
  flex: 1.2;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    display: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: -10%;
    left: -10%;
    width: 60%;
    height: 60%;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
    filter: blur(60px);
  }

  .content {
    position: relative;
    z-index: 10;
    max-width: 500px;
  }

  .logo-large {
    font-size: 3rem;
    font-weight: 900;
    margin-bottom: 2rem;
    background: linear-gradient(to right, #fff, #94a3b8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: flex;
    align-items: center;
    gap: 1rem;
    span { font-size: 3.5rem; color: #3b82f6; -webkit-text-fill-color: initial; }
  }

  h1 { font-size: 2.5rem; font-weight: 800; line-height: 1.2; margin-bottom: 1.5rem; }
  p { font-size: 1.125rem; color: #94a3b8; line-height: 1.6; }
`;

const FormSection = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1rem;
  background: #0f172a;

  @media (max-width: 768px) {
    min-height: 100vh;
  }
`;

const AuthCard = styled.div`
  width: 100%;
  max-width: 440px;
  padding: 1.5rem;
  background: rgba(30, 41, 59, 0.5);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
`;

const LogoMobile = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    justify-content: center;
    margin-bottom: 2rem;
    .box { width: 40px; height: 40px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #3b82f6; }
    .text { font-size: 1.25rem; font-weight: 900; }
  }
`;

const InputGroup = styled.div`
  margin-bottom: 1rem;
  label { display: block; font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.5rem; }
  .relative { position: relative; }
  span.icon { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #475569; font-size: 20px; }
  input {
    width: 100%;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    padding: 0.75rem 1rem 0.75rem 3rem;
    color: white;
    font-size: 0.875rem;
    transition: all 0.2s;
    &:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); }
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 0.875rem;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 1rem;
  &:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const ErrorMsg = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #f87171;
  padding: 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, login } = useAuth();

  // Navigate as soon as auth context confirms the user is set —
  // avoids the race condition where navigate() fired before
  // onAuthStateChange had finished updating context state.
  useEffect(() => {
    if (user) {
      navigate('/launchpad', { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      // Navigation is handled by the useEffect above — do NOT navigate here.
    } catch (err) {
      setError(err.message || 'Invalid email or password');
      setLoading(false);
    }
  };


  return (
    <AuthContainer>
      <BrandSection>
        <div className="content">
          <div className="logo-large">
            <span className="material-symbols-outlined">blur_on</span>
            PARADOX
          </div>
          <h1>Strategic Portfolio Management for Modern Real Estate.</h1>
          <p>
            Analyze your FIBRA performance with precision. Our enterprise-grade suite provides real-time insights into FFO, NOI, and risk profiling.
          </p>
        </div>
      </BrandSection>

      <FormSection>
        <AuthCard>
          <LogoMobile>
            <div className="box"><span className="material-symbols-outlined">blur_on</span></div>
            <div className="text">PARADOX</div>
          </LogoMobile>

          <div style={{ marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem', color: 'white' }}>System Login</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Secure access to the FIBRA Command Center</p>
          </div>

          {error && <ErrorMsg><span className="material-symbols-outlined">error</span> {error}</ErrorMsg>}

          <form onSubmit={handleLogin}>
            <InputGroup>
              <label>Professional Email</label>
              <div className="relative">
                <span className="material-symbols-outlined icon">mail</span>
                <input
                  type="email"
                  placeholder="analyst@fibramx.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </InputGroup>

            <InputGroup>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ marginBottom: 0 }}>Security Password</label>
                <Link to="/recovery" style={{ fontSize: '11px', color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>Recovery</Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined icon">key</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </InputGroup>

            <SubmitBtn type="submit" disabled={loading}>
              {loading ? 'Authenticating...' : 'Submit Credentials'}
            </SubmitBtn>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
            Unauthorized access is prohibited. <br />
            <Link to="/signup" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none', marginTop: '4px', display: 'inline-block' }}>Request Enterprise Access</Link>
          </p>
        </AuthCard>
      </FormSection>
    </AuthContainer>
  );
};

export default Login;
