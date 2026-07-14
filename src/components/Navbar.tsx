import React, { useState, useRef, useEffect } from 'react';
import { TabType, TabMetric, DashboardStats } from '../types';
import { useAuth } from '../context/AuthContext';
import { UserProfileModal } from './UserProfileModal';
import { Layers, CheckCircle, Flame, Sparkles, Code2, RotateCcw, User as UserIcon, LogOut, ChevronDown, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onResetProgress: () => void;
  metrics?: {
    neetcode?: TabMetric;
    common?: TabMetric;
    striver?: TabMetric;
    onlyNeetcode?: TabMetric;
    onlyStriver?: TabMetric;
  };
  stats?: DashboardStats | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onResetProgress,
  metrics,
  stats,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const tabs: { id: TabType; label: string; metric?: TabMetric; icon: React.ReactNode }[] = [
    { id: 'neetcode', label: 'NeetCode 250', metric: metrics?.neetcode, icon: <Layers size={15} /> },
    { id: 'common', label: 'Common Problems', metric: metrics?.common, icon: <CheckCircle size={15} /> },
    { id: 'striver', label: 'Striver 474', metric: metrics?.striver, icon: <Flame size={15} /> },
    { id: 'only-neetcode', label: 'Only NeetCode', metric: metrics?.onlyNeetcode, icon: <Sparkles size={15} /> },
    { id: 'only-striver', label: 'Only Striver', metric: metrics?.onlyStriver, icon: <Code2 size={15} /> },
  ];

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setShowDropdown(false);
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="sticky-navbar">
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}>
          {/* Brand Header */}
          <div
            onClick={() => navigate(user ? '/dashboard' : '/')}
            style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
          >
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: '#04201c',
              fontSize: 18,
              boxShadow: '0 4px 14px rgba(45, 212, 191, 0.3)',
            }}>
              ∩
            </div>
            <div>
              <h1 style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.3px', margin: 0 }}>
                DSA Sheet Hub
              </h1>
              <p style={{ fontSize: 12, color: '#6b7480', margin: 0 }}>
                Compare NeetCode 250 & Striver A2Z
              </p>
            </div>
          </div>

          {/* Right Action Controls: Reset & User Profile Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={onResetProgress}
              title="Reset all problem progress"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: 'transparent',
                border: '1px solid #262b31',
                color: '#8b94a0',
                borderRadius: 8,
                padding: '7px 12px',
                fontSize: 12.5,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <RotateCcw size={14} /> Reset Progress
            </button>

            {/* User Profile Dropdown */}
            {user ? (
              <div style={{ position: 'relative' }} ref={dropdownRef}>
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(45, 212, 191, 0.1)',
                    border: '1px solid rgba(45, 212, 191, 0.25)',
                    color: '#2dd4bf',
                    borderRadius: 8,
                    padding: '7px 14px',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <UserIcon size={15} />
                  <span>👤 {user.username}</span>
                  <ChevronDown size={14} />
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 8,
                    width: 170,
                    background: '#11151c',
                    border: '1px solid #262c36',
                    borderRadius: 10,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                    overflow: 'hidden',
                    zIndex: 200,
                  }}>
                    <button
                      onClick={() => { setShowDropdown(false); setShowProfileModal(true); }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 14px',
                        fontSize: 13,
                        color: '#e6e8eb',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <UserIcon size={14} color="#2dd4bf" /> Profile
                    </button>

                    <button
                      onClick={() => { setShowDropdown(false); setShowProfileModal(true); }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 14px',
                        fontSize: 13,
                        color: '#e6e8eb',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        borderTop: '1px solid #1c222b',
                      }}
                    >
                      <Award size={14} color="#3b82f6" /> My Progress
                    </button>

                    <button
                      onClick={handleLogout}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 14px',
                        fontSize: 13,
                        color: '#f0616d',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        borderTop: '1px solid #1c222b',
                      }}
                    >
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => navigate('/login')}
                  style={{
                    background: 'transparent',
                    border: '1px solid #262b31',
                    color: '#e6e8eb',
                    borderRadius: 8,
                    padding: '7px 14px',
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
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
                    borderRadius: 8,
                    padding: '7px 14px',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs Container */}
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 24px 10px',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
        }}>
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            const completed = t.metric?.completed || 0;
            const total = t.metric?.total || 0;

            return (
              <button
                key={t.id}
                onClick={() => onSelectTab(t.id)}
                className={`nav-tab ${isActive ? 'active' : ''}`}
              >
                {t.icon}
                <span>{t.label}</span>
                <span className="mono" style={{
                  fontSize: 11,
                  padding: '2px 7px',
                  borderRadius: 99,
                  background: isActive ? 'rgba(45, 212, 191, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                  color: isActive ? '#2dd4bf' : '#6b7480',
                }}>
                  {completed}/{total}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        user={user}
        stats={stats || null}
      />
    </>
  );
};
