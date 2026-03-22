// src/pages/Signup.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { paradoxRegisterUser } from '../utils/auth';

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
  background: linear-gradient(225deg, #1e293b 0%, #0f172a 100%);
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
    bottom: -10%;
    right: -10%;
    width: 60%;
    height: 60%;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%);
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
    span { font-size: 3.5rem; color: #10b981; -webkit-text-fill-color: initial; }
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
  max-width: 500px;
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
    .box { width: 40px; height: 40px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #10b981; }
    .text { font-size: 1.25rem; font-weight: 900; }
  }
`;

const InputGroup = styled.div`
  margin-bottom: 0.875rem;
  label { display: block; font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.5rem; }
  input {
    width: 100%;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    padding: 0.75rem 1rem;
    color: white;
    font-size: 0.875rem;
    &:focus { outline: none; border-color: #10b981; box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1); }
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 0.875rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.875rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: all 0.2s;
  &:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); }
`;

import { useAuth } from '../context/AuthContext';

// ... (styled components unchanged)

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    org: 'FIBRA MX'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        org: formData.org
      });
      // Supabase usually requires email verification by default.
      // We'll show a message or just redirect if auto-confirm is on.
      alert('Registration successful! Please check your email for verification.');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Could not create account');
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
          <h1>Join the Future of FIBRA Intelligence.</h1>
          <p>
            Scale your real estate operations with an automated platform that handles the complexity of ESG, Financials, and Risk Management 24/7.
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
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem', color: 'white' }}>Enterprise Access</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Start your 14-day administrative trial</p>
          </div>

          {error && <p style={{ color: '#f87171', fontSize: '0.875rem', marginBottom: '1rem', background: 'rgba(239,68,68,0.1)', padding: '10px', borderRadius: '8px' }}>{error}</p>}

          <form onSubmit={handleSignup}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <InputGroup>
                <label>First Name</label>
                <input type="text" placeholder="John" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} required />
              </InputGroup>
              <InputGroup>
                <label>Last Name</label>
                <input type="text" placeholder="Doe" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} required />
              </InputGroup>
            </div>

            <InputGroup>
              <label>Organization / FIBRA Name</label>
              <input type="text" placeholder="FIBRA MX" value={formData.org} onChange={e => setFormData({ ...formData, org: e.target.value })} required />
            </InputGroup>

            <InputGroup>
              <label>Corporate Email</label>
              <input type="email" placeholder="j.doe@company.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
            </InputGroup>

            <InputGroup>
              <label>Security Password</label>
              <input type="password" placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
            </InputGroup>

            <SubmitBtn type="submit">Initialize Enterprise Account</SubmitBtn>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
            Already have access? <Link to="/login" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>Sign in to Workspace</Link>
          </p>
        </AuthCard>
      </FormSection>
    </AuthContainer>
  );
};

export default Signup;
