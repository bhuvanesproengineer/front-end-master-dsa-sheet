import React from 'react';
import { User, DashboardStats } from '../types';
import { User as UserIcon, Mail, Calendar, CheckCircle2, X } from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  stats: DashboardStats | null;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  stats,
}) => {
  if (!isOpen || !user) return null;

  const joinedDate = user.created_at
    ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    : 'Recently';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      background: 'rgba(5, 7, 10, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{
        background: '#11151c',
        border: '1px solid #2a313c',
        borderRadius: 16,
        padding: '24px 28px',
        maxWidth: 420,
        width: '100%',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
        position: 'relative',
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'transparent',
            border: 'none',
            color: '#6b7480',
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
          }}
        >
          <X size={18} />
        </button>

        {/* User Avatar & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #2dd4bf, #0ea5a0)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            fontWeight: 800,
            color: '#04201c',
          }}>
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#f3f4f6', margin: '0 0 2px 0' }}>
              {user.username}
            </h3>
            <div style={{ fontSize: 12, color: '#6b7480' }}>User Profile</div>
          </div>
        </div>

        {/* Account Details */}
        <div style={{
          background: '#0a0d11',
          border: '1px solid #1c222b',
          borderRadius: 10,
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          marginBottom: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#8b94a0' }}>
            <UserIcon size={15} color="#2dd4bf" />
            <span>Username: <strong style={{ color: '#e6e8eb' }}>{user.username}</strong></span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#8b94a0' }}>
            <Mail size={15} color="#3b82f6" />
            <span>Email: <strong style={{ color: '#e6e8eb' }}>{user.email}</strong></span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#8b94a0' }}>
            <Calendar size={15} color="#a78bfa" />
            <span>Member Since: <strong style={{ color: '#e6e8eb' }}>{joinedDate}</strong></span>
          </div>
        </div>

        {/* User Solved Statistics Summary */}
        {stats && (
          <div style={{
            background: '#0a0d11',
            border: '1px solid #1c222b',
            borderRadius: 10,
            padding: '14px 16px',
          }}>
            <div style={{ fontSize: 12, color: '#6b7480', fontWeight: 600, textTransform: 'uppercase', marginBottom: 10 }}>
              Personal Progress Summary
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12.5 }}>
              <div>NeetCode 250: <strong className="mono" style={{ color: '#2dd4bf' }}>{stats.neetcode.completed}/{stats.neetcode.total}</strong></div>
              <div>Striver 474: <strong className="mono" style={{ color: '#a78bfa' }}>{stats.striver.completed}/{stats.striver.total}</strong></div>
              <div>Common Problems: <strong className="mono" style={{ color: '#60a5fa' }}>{stats.common.completed}/{stats.common.total}</strong></div>
              <div>Only NeetCode: <strong className="mono" style={{ color: '#8b94a0' }}>{stats.onlyNeetcode.completed}/{stats.onlyNeetcode.total}</strong></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
