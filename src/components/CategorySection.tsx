import React from 'react';
import { UnifiedProblem } from '../types';
import { ProblemCard } from './ProblemCard';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface CategorySectionProps {
  title: string;
  problems: UnifiedProblem[];
  onToggleComplete: (url: string, source: string, currentStatus: boolean) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  problems,
  onToggleComplete,
  isOpen,
  onToggleOpen,
}) => {
  const solvedCount = problems.filter((p) => p.completed).length;
  const totalCount = problems.length;
  const percentage = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div style={{
      border: '1px solid #1c2127',
      borderRadius: 10,
      marginBottom: 12,
      overflow: 'hidden',
      background: '#0e1114',
    }}>
      {/* Accordion Category Header */}
      <div
        onClick={onToggleOpen}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '13px 18px',
          cursor: 'pointer',
          userSelect: 'none',
          background: isOpen ? '#12161b' : '#0e1114',
          transition: 'background 0.2s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isOpen ? <ChevronDown size={17} color="#5b6470" /> : <ChevronRight size={17} color="#5b6470" />}
          <span style={{ fontWeight: 600, fontSize: 14.5, color: '#e6e8eb' }}>
            {title}
          </span>
          <span className="mono" style={{ fontSize: 12, color: '#5b6470' }}>
            {solvedCount}/{totalCount}
          </span>
        </div>

        {/* Mini Section Progress Bar */}
        <div style={{ width: 110, height: 6, borderRadius: 99, background: '#1c2127', overflow: 'hidden' }}>
          <div style={{
            width: `${percentage}%`,
            height: '100%',
            background: percentage === 100 ? '#22c55e' : '#2dd4bf',
            transition: 'width 0.3s ease',
          }} />
        </div>
      </div>

      {/* Accordion Body */}
      {isOpen && (
        <div>
          {problems.map((problem, idx) => (
            <ProblemCard
              key={`${title}-${idx}-${problem.id || (problem as any).name || (problem as any).question_title}`}
              problem={problem}
              onToggleComplete={onToggleComplete}
              showCategory={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};
