import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { User, Lock, LogIn, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.login({ identifier: identifier.trim(), password });
      if (res.token && res.user) {
        login(res.token, res.user);
        navigate('/dashboard');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.response?.data?.error || 'Invalid credentials or connection issue');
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
        maxWidth: 400,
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
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px 0' }}>Welcome Back</h2>
          <p style={{ fontSize: 13, color: '#6b7480', margin: 0 }}>Log in to access your DSA Sheet Hub progress</p>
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
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8b94a0', marginBottom: 6, textTransform: 'uppercase' }}>
              Username or Email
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
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your username or email"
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
                placeholder="Enter your password"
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
            <LogIn size={16} /> {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 13, color: '#6b7480' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#2dd4bf', textDecoration: 'none', fontWeight: 600 }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
