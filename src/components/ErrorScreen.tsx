import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorScreenProps {
  message: string;
  onRetry: () => void;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({ message, onRetry }) => {
  return (
    <div style={{
      margin: '40px auto',
      maxWidth: 500,
      padding: '30px 24px',
      background: 'rgba(240, 97, 109, 0.08)',
      border: '1px solid rgba(240, 97, 109, 0.25)',
      borderRadius: 14,
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
    }}>
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 99,
        background: 'rgba(240, 97, 109, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#f0616d',
      }}>
        <AlertTriangle size={24} />
      </div>

      <div>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0616d', margin: '0 0 6px 0' }}>
          Unable to Load DSA Sheets
        </h3>
        <p style={{ fontSize: 13, color: '#8b94a0', margin: 0, lineHeight: 1.5 }}>
          {message || 'A network error or database issue occurred while fetching problem datasets.'}
        </p>
      </div>

      <button
        onClick={onRetry}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: '#f0616d',
          color: '#ffffff',
          border: 'none',
          borderRadius: 8,
          padding: '8px 18px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          marginTop: 6,
          boxShadow: '0 4px 14px rgba(240, 97, 109, 0.3)',
          transition: 'transform 0.15s ease',
        }}
      >
        <RefreshCw size={15} /> Retry Connection
      </button>
    </div>
  );
};
