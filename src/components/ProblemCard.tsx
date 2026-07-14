import React, { useState } from 'react';
import { UnifiedProblem } from '../types';
import { DIFF_STYLES, getProblemTitle, getLeetCodeUrl } from '../utils/comparison';
import { NotificationModal } from './NotificationModal';
import { Check, ExternalLink, Youtube, BookOpen, Sparkles } from 'lucide-react';

interface ProblemCardProps {
  problem: UnifiedProblem;
  onToggleComplete: (url: string, source: string, currentStatus: boolean) => void;
  showCategory?: boolean;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onToggleComplete,
  showCategory = true,
}) => {
  const [showModal, setShowModal] = useState(false);

  const title = getProblemTitle(problem);
  const lcUrl = getLeetCodeUrl(problem);
  const isCompleted = Boolean(problem.completed);
  const diffStyle = DIFF_STYLES[problem.difficulty] || DIFF_STYLES.Medium;

  // Striver & NeetCode specific properties
  const ytLink = (problem as any).yt_link;
  const editorialLink = (problem as any).editorial_link;
  const plusLink = (problem as any).plus_link;
  const neetcodeUrl = (problem as any).neetcode_url;
  const category = (problem as any).category || (problem as any).topic || (problem as any).sub_step_title || '';

  // Explicit check for native LeetCode URL availability
  const isLeetcodeAvailable = (problem as any).isLeetcodeAvailable !== undefined
    ? Boolean((problem as any).isLeetcodeAvailable)
    : Boolean((problem as any).leetcode_url || ((problem as any).lc_link && (problem as any).lc_link.trim() !== ''));

  const handleLinkClick = (e: React.MouseEvent) => {
    if (!isLeetcodeAvailable) {
      e.preventDefault();
      e.stopPropagation();
      setShowModal(true);
    }
  };

  const handleCheckboxClick = () => {
    const source = (problem as any).sources?.[0] || 'General';
    const progressKey = isLeetcodeAvailable ? lcUrl : `striver_custom_${(problem as any).id || title}`;
    onToggleComplete(progressKey, source, isCompleted);
  };

  return (
    <>
      <div
        className="problem-row"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          padding: '12px 18px',
          borderTop: '1px solid #14181d',
          background: isCompleted ? 'rgba(14, 17, 20, 0.4)' : '#0e1114',
          transition: 'background 0.15s ease',
        }}
      >
        {/* Left section: Checkbox + Title + Category + Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
          {/* Completion Checkbox */}
          <button
            className="chk-btn"
            onClick={handleCheckboxClick}
            aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
            style={{
              border: `1.5px solid ${isCompleted ? '#2dd4bf' : '#2b313a'}`,
              background: isCompleted ? '#2dd4bf' : 'transparent',
            }}
          >
            {isCompleted && <Check size={13} color="#04201c" strokeWidth={3} />}
          </button>

          {/* Title & Category */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <a
                href={isLeetcodeAvailable ? lcUrl : undefined}
                onClick={handleLinkClick}
                target={isLeetcodeAvailable ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: isCompleted ? '#6b7480' : '#dfe3e8',
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                {title}
              </a>

              {/* Source Badges */}
              {problem.sources && problem.sources.map((src) => {
                let badgeClass = 'badge-neetcode';
                if (src.includes('Striver')) badgeClass = 'badge-striver';
                if (src === 'Common' || src.includes('Both')) badgeClass = 'badge-common';

                return (
                  <span
                    key={src}
                    className={`mono ${badgeClass}`}
                    style={{
                      fontSize: 10.5,
                      padding: '2px 7px',
                      borderRadius: 4,
                      fontWeight: 600,
                    }}
                  >
                    {src}
                  </span>
                );
              })}
            </div>

            {showCategory && category && (
              <div style={{ fontSize: 11.5, color: '#5b6470', marginTop: 2 }}>
                {typeof category === 'string' ? category : 'General'}
              </div>
            )}
          </div>
        </div>

        {/* Right section: Links & Difficulty Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          {/* Additional Links (YT, Editorial, NeetCode) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {ytLink && (
              <a
                href={ytLink}
                target="_blank"
                rel="noreferrer"
                title="YouTube Solution"
                style={{ color: '#ef4444', opacity: 0.8, transition: 'opacity 0.2s' }}
              >
                <Youtube size={15} />
              </a>
            )}

            {(editorialLink || plusLink) && (
              <a
                href={editorialLink || plusLink}
                target="_blank"
                rel="noreferrer"
                title="TakeUForward Article"
                style={{ color: '#a78bfa', opacity: 0.8, transition: 'opacity 0.2s' }}
              >
                <BookOpen size={14} />
              </a>
            )}

            {neetcodeUrl && (
              <a
                href={`https://neetcode.io${neetcodeUrl}`}
                target="_blank"
                rel="noreferrer"
                title="NeetCode Solution"
                style={{ color: '#2dd4bf', opacity: 0.8, transition: 'opacity 0.2s' }}
              >
                <Sparkles size={14} />
              </a>
            )}
          </div>

          {/* Difficulty Badge */}
          <span
            style={{
              fontSize: 11,
              padding: '3px 8px',
              borderRadius: 5,
              color: diffStyle.color,
              background: diffStyle.bg,
              fontWeight: 600,
            }}
          >
            {problem.difficulty}
          </span>

          {/* LeetCode Icon Button (Red arrow if unavailable on LeetCode) */}
          <a
            href={isLeetcodeAvailable ? lcUrl : undefined}
            onClick={handleLinkClick}
            target={isLeetcodeAvailable ? '_blank' : undefined}
            rel="noreferrer"
            title={isLeetcodeAvailable ? 'Open on LeetCode' : 'Problem not available on LeetCode'}
            style={{
              color: isLeetcodeAvailable ? '#5b6470' : '#f0616d',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              opacity: isLeetcodeAvailable ? 1 : 0.9,
              padding: isLeetcodeAvailable ? 0 : '3px 5px',
              borderRadius: isLeetcodeAvailable ? 0 : 4,
              background: isLeetcodeAvailable ? 'transparent' : 'rgba(240, 97, 109, 0.12)',
            }}
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Inline Notification Modal Alert */}
      <NotificationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        problemName={title}
        ytLink={ytLink}
        editorialLink={editorialLink}
        plusLink={plusLink}
      />
    </>
  );
};
