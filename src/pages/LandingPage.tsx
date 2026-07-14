import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Zap,
  Database,
  Mail,
  Send,
  Linkedin,
  Instagram,
  Users,
  MessageSquare,
  ExternalLink,
  Download
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [userCountLoading, setUserCountLoading] = useState<boolean>(true);
  const [userCountError, setUserCountError] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    api.getUserStats()
      .then((data) => {
        if (isMounted) {
          setTotalUsers(data.totalUsers);
          setUserCountLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load user count:', err);
        if (isMounted) {
          setUserCountError(true);
          setUserCountLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0b0d10', color: '#e6e8eb', fontFamily: "'Inter', sans-serif" }}>
      {/* Top Header */}
      <header style={{
        borderBottom: '1px solid #1c2127',
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(11, 13, 16, 0.9)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a
            href="/logo.png"
            download="DSA-Sheet-Hub-Logo.png"
            title="Click to Download Logo"
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <img
              src="/logo.png"
              alt="DSA Sheet Hub Logo"
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                objectFit: 'cover',
                boxShadow: '0 4px 15px rgba(45, 212, 191, 0.3)',
                cursor: 'pointer',
              }}
            />
          </a>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.3px', margin: 0, background: 'linear-gradient(to right, #ffffff, #2dd4bf)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              DSA Sheet Hub
            </h1>
            <p style={{ fontSize: 12, color: '#6b7480', margin: 0 }}>Smart Coding Interview Preparation</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          {user ? (
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
                color: '#04201c',
                border: 'none',
                borderRadius: 9,
                padding: '9px 18px',
                fontSize: 13.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Go to Dashboard <ArrowRight size={16} />
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate('/login')}
                style={{
                  background: 'transparent',
                  border: '1px solid #262b31',
                  color: '#e6e8eb',
                  borderRadius: 9,
                  padding: '9px 18px',
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                Login
              </button>
              <button
                onClick={() => navigate('/signup')}
                style={{
                  background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
                  color: '#04201c',
                  border: 'none',
                  borderRadius: 9,
                  padding: '9px 20px',
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(45, 212, 191, 0.3)',
                }}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: 1100, margin: '60px auto 0', padding: '0 24px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(45, 212, 191, 0.1)',
          border: '1px solid rgba(45, 212, 191, 0.25)',
          color: '#2dd4bf',
          padding: '6px 14px',
          borderRadius: 99,
          fontSize: 12.5,
          fontWeight: 600,
          marginBottom: 20,
        }}>
          <Sparkles size={14} /> NeetCode 250 ∩ Striver A2Z Integration Engine
        </div>

        <h1 style={{
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-1px',
          margin: '0 0 20px 0',
          background: 'linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Master Coding Interviews with <br />
          <span style={{ background: 'linear-gradient(135deg, #2dd4bf, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Smart Sheet Comparison
          </span>
        </h1>

        <p style={{ fontSize: 17, color: '#8b94a0', maxWidth: 720, margin: '0 auto 36px', lineHeight: 1.6 }}>
          Never solve the same problem twice. **DSA Sheet Hub** compares NeetCode 250 and Striver A2Z (474 problems) side-by-side, isolating the exact 122 shared problems and giving you targeted, zero-duplicate interview preparation.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/signup')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
              color: '#04201c',
              border: 'none',
              borderRadius: 12,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(45, 212, 191, 0.3)',
            }}
          >
            Get Started Free <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate('/login')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid #262b31',
              color: '#e6e8eb',
              borderRadius: 12,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Existing User Login
          </button>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section style={{ maxWidth: 1100, margin: '80px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 10px 0' }}>Why Students Choose DSA Sheet Hub</h2>
          <p style={{ color: '#6b7480', fontSize: 14.5 }}>Built for software engineers, CS students, and competitive programmers</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {/* Card 1 */}
          <div style={{
            background: 'rgba(14, 17, 20, 0.85)',
            border: '1px solid #1c2127',
            borderRadius: 16,
            padding: '24px 28px',
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(45, 212, 191, 0.12)',
              color: '#2dd4bf',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <CheckCircle2 size={22} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>122 Common Intersection Problems</h3>
            <p style={{ fontSize: 13.5, color: '#8b94a0', lineHeight: 1.5 }}>
              Automatically calculates the exact problem overlap between NeetCode 250 and Striver A2Z by LeetCode URL.
            </p>
          </div>

          {/* Card 2 */}
          <div style={{
            background: 'rgba(14, 17, 20, 0.85)',
            border: '1px solid #1c2127',
            borderRadius: 16,
            padding: '24px 28px',
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(139, 92, 246, 0.12)',
              color: '#a78bfa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Database size={22} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Personal Progress Persistence</h3>
            <p style={{ fontSize: 13.5, color: '#8b94a0', lineHeight: 1.5 }}>
              All solved status records are stored in SQLite under your user account, restoring progress on every device.
            </p>
          </div>

          {/* Card 3 */}
          <div style={{
            background: 'rgba(14, 17, 20, 0.85)',
            border: '1px solid #1c2127',
            borderRadius: 16,
            padding: '24px 28px',
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(59, 130, 246, 0.12)',
              color: '#60a5fa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Zap size={22} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>5 Custom Sheet Navigation Tabs</h3>
            <p style={{ fontSize: 13.5, color: '#8b94a0', lineHeight: 1.5 }}>
              Switch instantly between NeetCode 250, Common Problems, Striver 474, Only NeetCode, and Only Striver views.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ maxWidth: 1100, margin: '80px auto 60px', padding: '0 24px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(14, 17, 20, 0.95) 0%, rgba(20, 26, 33, 0.9) 100%)',
          border: '1px solid #1c2127',
          borderRadius: 20,
          padding: '40px 32px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: 150,
            height: 150,
            background: 'radial-gradient(circle, rgba(45, 212, 191, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }} />

          <div style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: 'rgba(45, 212, 191, 0.12)',
            color: '#2dd4bf',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}>
            <MessageSquare size={24} />
          </div>

          <h2 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 14px 0', color: '#ffffff' }}>
            Have a Suggestion or Feedback?
          </h2>

          <p style={{ fontSize: 15, color: '#8b94a0', maxWidth: 640, margin: '0 auto 24px', lineHeight: 1.6 }}>
            If you have any suggestions, feature requests, bug reports, or ideas to improve DSA Sheet Hub, I'd love to hear from you. Feel free to reach out anytime.
          </p>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid #262b31',
            padding: '8px 18px',
            borderRadius: 10,
            marginBottom: 28,
          }}>
            <Mail size={16} color="#2dd4bf" />
            <a
              href="mailto:bhuvanesab360@gmail.com"
              style={{ color: '#2dd4bf', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}
            >
              bhuvanesab360@gmail.com
            </a>
          </div>

          <div>
            <a
              href="mailto:bhuvanesab360@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
                color: '#04201c',
                border: 'none',
                borderRadius: 12,
                padding: '13px 28px',
                fontSize: 15,
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 6px 20px rgba(45, 212, 191, 0.25)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
            >
              <Send size={18} /> Send Email
            </a>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section style={{ maxWidth: 1100, margin: '0 auto 80px', padding: '0 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 24px 0', color: '#ffffff' }}>
          Connect with Me
        </h2>

        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://www.linkedin.com/in/bhuvaneswaran26/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'rgba(14, 17, 20, 0.85)',
              border: '1px solid #1c2127',
              borderRadius: 14,
              padding: '14px 24px',
              color: '#e6e8eb',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 14.5,
              transition: 'all 0.2s ease-in-out',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#0077b5';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 119, 181, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1c2127';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'rgba(0, 119, 181, 0.12)',
              color: '#0077b5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Linkedin size={20} />
            </div>
            <span>LinkedIn</span>
            <ExternalLink size={14} style={{ color: '#6b7480' }} />
          </a>

          <a
            href="https://www.instagram.com/callmebhuvanes/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'rgba(14, 17, 20, 0.85)',
              border: '1px solid #1c2127',
              borderRadius: 14,
              padding: '14px 24px',
              color: '#e6e8eb',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 14.5,
              transition: 'all 0.2s ease-in-out',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#e1306c';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(225, 48, 108, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1c2127';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'rgba(225, 48, 108, 0.12)',
              color: '#e1306c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Instagram size={20} />
            </div>
            <span>Instagram</span>
            <ExternalLink size={14} style={{ color: '#6b7480' }} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1c2127',
        background: 'rgba(8, 10, 12, 0.95)',
        padding: '40px 24px 30px',
        color: '#8b94a0',
        fontSize: 13.5,
      }}>
        <div style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}>
          {/* Top row: Live Stats & Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            flexWrap: 'wrap',
            textAlign: 'center',
          }}>
            {/* Community Stats Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(45, 212, 191, 0.08)',
              border: '1px solid rgba(45, 212, 191, 0.2)',
              color: '#2dd4bf',
              padding: '6px 14px',
              borderRadius: 99,
              fontWeight: 600,
              fontSize: 13,
            }}>
              <Users size={15} />
              <span>
                {
                  userCountLoading
                    ? '👥 Registered Users: Loading...'
                    : userCountError
                      ? 'Users: --'
                      : `👥 Registered Users: ${totalUsers}`
                }
              </span>
            </div>

            {/* Email link */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Mail size={14} color="#6b7480" />
              <a
                href="mailto:bhuvanesab360@gmail.com"
                style={{ color: '#e6e8eb', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#2dd4bf')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#e6e8eb')}
              >
                bhuvanesab360@gmail.com
              </a>
            </div>

            {/* Social Links */}
            <a
              href="https://www.linkedin.com/in/bhuvaneswaran26/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#e6e8eb',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#2dd4bf')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#e6e8eb')}
            >
              <Linkedin size={14} /> LinkedIn
            </a>

            <a
              href="https://www.instagram.com/callmebhuvanes/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#e6e8eb',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#2dd4bf')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#e6e8eb')}
            >
              <Instagram size={14} /> Instagram
            </a>

            {/* Download Logo Button */}
            <a
              href="/logo.png"
              download="DSA-Sheet-Hub-Logo.png"
              title="Download official DSA Sheet Hub Logo"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#2dd4bf',
                textDecoration: 'none',
                transition: 'color 0.2s',
                fontWeight: 600,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#2dd4bf')}
            >
              <Download size={14} /> Download Logo
            </a>

            {/* Version */}
            <span style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid #1c2127',
              padding: '2px 8px',
              borderRadius: 6,
              fontSize: 12,
              color: '#6b7480'
            }}>
              Version 1.0.0
            </span>
          </div>

          {/* Bottom row: Copyright */}
          <div style={{ color: '#5b6470', fontSize: 13, textAlign: 'center' }}>
            &copy; 2026 DSA Sheet Hub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
