// src/pages/Recovery.jsx
import React, { useState } from 'react';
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  &:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const SuccessMsg = styled.div`
  text-align: center;
  .icon-box {
    width: 64px;
    height: 64px;
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    span { font-size: 32px; }
  }
`;

const Recovery = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleRecovery = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <AuthContainer>
            <BrandSection>
                <div className="content">
                    <div className="logo-large">
                        <span className="material-symbols-outlined">blur_on</span>
                        PARADOX
                    </div>
                    <h1>Reclaim Your Command Center.</h1>
                    <p>
                        Forgot your credentials? No problem. Provide your professional email and we'll send a secure link to reset your access in seconds.
                    </p>
                </div>
            </BrandSection>

            <FormSection>
                <AuthCard>
                    <LogoMobile>
                        <div className="box"><span className="material-symbols-outlined">blur_on</span></div>
                        <div className="text">PARADOX</div>
                    </LogoMobile>

                    {!submitted ? (
                        <>
                            <div style={{ marginBottom: '1rem' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem', color: 'white' }}>Password Recovery</h2>
                                <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Secure identity verification</p>
                            </div>

                            <form onSubmit={handleRecovery}>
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

                                <SubmitBtn type="submit" disabled={loading}>
                                    {loading ? 'Processing...' : (
                                        <>
                                            Send Reset Link
                                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>send</span>
                                        </>
                                    )}
                                </SubmitBtn>
                            </form>
                        </>
                    ) : (
                        <SuccessMsg>
                            <div className="icon-box">
                                <span className="material-symbols-outlined">mark_email_read</span>
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', color: 'white' }}>Link Sent</h2>
                            <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                                Check your inbox at <span style={{ color: 'white', fontWeight: 600 }}>{email}</span> for instructions to reset your password.
                            </p>
                        </SuccessMsg>
                    )}

                    <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
                        Remember your password? <br />
                        <Link to="/login" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none', marginTop: '4px', display: 'inline-block' }}>Back to Sign In</Link>
                    </p>
                </AuthCard>
            </FormSection>
        </AuthContainer>
    );
};

export default Recovery;
