import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { User, Mail, Lock, UserPlus, AlertCircle } from 'lucide-react';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.signup({
        username: username.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      });

      if (res.token && res.user) {
        login(res.token, res.user);
        navigate('/dashboard');
      }
    } catch (err: any) {
      console.error('Signup error:', err);
      setError(err.response?.data?.error || 'Registration failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0b0d10',
      color: '#e6e8eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{
        maxWidth: 420,
        width: '100%',
        background: '#0e1114',
        border: '1px solid #1c2127',
        borderRadius: 16,
        padding: '32px 28px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div
            onClick={() => navigate('/')}
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: '#04201c',
              fontSize: 22,
              margin: '0 auto 12px',
              cursor: 'pointer',
            }}
          >
            ∩
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px 0' }}>Create Your Account</h2>
          <p style={{ fontSize: 13, color: '#6b7480', margin: 0 }}>Start tracking NeetCode 250 & Striver A2Z sheets</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{
            background: 'rgba(240, 97, 109, 0.12)',
            border: '1px solid rgba(240, 97, 109, 0.3)',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            color: '#f0616d',
            fontSize: 13,
          }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8b94a0', marginBottom: 6, textTransform: 'uppercase' }}>
              Username
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#12151a',
              border: '1px solid #1c2127',
              borderRadius: 8,
              padding: '10px 14px',
            }}>
              <User size={16} color="#5b6470" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a username"
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#e6e8eb',
                  fontSize: 13.5,
                  width: '100%',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8b94a0', marginBottom: 6, textTransform: 'uppercase' }}>
              Email Address
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#12151a',
              border: '1px solid #1c2127',
              borderRadius: 8,
              padding: '10px 14px',
            }}>
              <Mail size={16} color="#5b6470" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#e6e8eb',
                  fontSize: 13.5,
                  width: '100%',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8b94a0', marginBottom: 6, textTransform: 'uppercase' }}>
              Password
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#12151a',
              border: '1px solid #1c2127',
              borderRadius: 8,
              padding: '10px 14px',
            }}>
              <Lock size={16} color="#5b6470" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#e6e8eb',
                  fontSize: 13.5,
                  width: '100%',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8b94a0', marginBottom: 6, textTransform: 'uppercase' }}>
              Confirm Password
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#12151a',
              border: '1px solid #1c2127',
              borderRadius: 8,
              padding: '10px 14px',
            }}>
              <Lock size={16} color="#5b6470" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#e6e8eb',
                  fontSize: 13.5,
                  width: '100%',
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
              color: '#04201c',
              border: 'none',
              borderRadius: 9,
              padding: '12px',
              fontSize: 14,
              fontWeight: 700,
              cursor: loading ? 'wait' : 'pointer',
              marginTop: 6,
              opacity: loading ? 0.7 : 1,
            }}
          >
            <UserPlus size={16} /> {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 13, color: '#6b7480' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#2dd4bf', textDecoration: 'none', fontWeight: 600 }}>
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
