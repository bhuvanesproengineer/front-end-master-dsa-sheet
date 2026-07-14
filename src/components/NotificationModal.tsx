import React from 'react';
import { AlertCircle, Youtube, BookOpen, Search, X } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  problemName: string;
  ytLink?: string | null;
  editorialLink?: string | null;
  plusLink?: string | null;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  problemName,
  ytLink,
  editorialLink,
  plusLink,
}) => {
  if (!isOpen) return null;

  const mainSolutionLink = editorialLink || plusLink;
  const gfgSearchUrl = `https://www.geeksforgeeks.org/search/?gq=${encodeURIComponent(problemName)}`;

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
      animation: 'fadeIn 0.2s ease forwards',
    }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div style={{
        background: '#11151c',
        border: '1px solid rgba(240, 97, 109, 0.35)',
        borderRadius: 16,
        padding: '24px 28px',
        maxWidth: 450,
        width: '100%',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(240, 97, 109, 0.2)',
        position: 'relative',
        animation: 'scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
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

        {/* Modal Alert Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'rgba(240, 97, 109, 0.15)',
            border: '1px solid rgba(240, 97, 109, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f0616d',
            flexShrink: 0,
          }}>
            <AlertCircle size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f3f4f6', margin: '0 0 2px 0' }}>
              Problem Not Available on LeetCode
            </h3>
            <div style={{ fontSize: 12, color: '#f0616d', fontWeight: 600 }}>
              Striver A2Z Practice Question
            </div>
          </div>
        </div>

        {/* Alert Description */}
        <p style={{
          fontSize: 13.5,
          color: '#9aa3ad',
          lineHeight: 1.5,
          margin: '0 0 18px 0',
          background: '#0a0d11',
          padding: '12px 14px',
          borderRadius: 8,
          border: '1px solid #1c222b',
        }}>
          The problem <strong style={{ color: '#e6e8eb' }}>"{problemName}"</strong> is not available on LeetCode. This problem may be available on <strong style={{ color: '#3ecf8e' }}>GeeksforGeeks</strong> or <strong style={{ color: '#a78bfa' }}>TakeUForward</strong>.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* GeeksforGeeks Search Suggestion */}
          <a
            href={gfgSearchUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              background: 'linear-gradient(135deg, #2e7d32, #1b5e20)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: 13,
              padding: '10px 16px',
              borderRadius: 9,
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(46, 125, 50, 0.3)',
            }}
          >
            <Search size={15} /> Search on GeeksforGeeks
          </a>

          {mainSolutionLink && (
            <a
              href={mainSolutionLink}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: 13,
                padding: '9.5px 16px',
                borderRadius: 9,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(139, 92, 246, 0.3)',
              }}
            >
              <BookOpen size={16} /> Read TakeUForward Article
            </a>
          )}

          {ytLink && (
            <a
              href={ytLink}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                fontWeight: 600,
                fontSize: 13,
                padding: '9px 16px',
                borderRadius: 9,
                textDecoration: 'none',
              }}
            >
              <Youtube size={16} /> Watch YouTube Video Solution
            </a>
          )}

          <button
            onClick={onClose}
            style={{
              width: '100%',
              background: '#1c222b',
              border: '1px solid #2a313c',
              color: '#9aa3ad',
              fontSize: 12.5,
              fontWeight: 500,
              padding: '8px 16px',
              borderRadius: 9,
              cursor: 'pointer',
              marginTop: 4,
            }}
          >
            Close Alert
          </button>
        </div>
      </div>
    </div>
  );
};
