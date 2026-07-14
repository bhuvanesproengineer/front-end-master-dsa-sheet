import React from 'react';
import { Difficulty } from '../types';
import { DIFF_STYLES } from '../utils/comparison';
import { Filter, ChevronsDown, ChevronsUp } from 'lucide-react';

interface FiltersProps {
  selectedDifficulty: 'All' | Difficulty;
  onSelectDifficulty: (diff: 'All' | Difficulty) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  categories: string[];
  onExpandAll?: () => void;
  onCollapseAll?: () => void;
}

export const Filters: React.FC<FiltersProps> = ({
  selectedDifficulty,
  onSelectDifficulty,
  selectedCategory,
  onSelectCategory,
  categories,
  onExpandAll,
  onCollapseAll,
}) => {
  const difficulties: ('All' | Difficulty)[] = ['All', 'Easy', 'Medium', 'Hard'];

  const availableCategories = ['All Categories', ...Array.from(new Set(categories)).sort()];

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
    }}>
      {/* Difficulty Filter Buttons */}
      <div style={{ display: 'flex', gap: 6 }}>
        {difficulties.map((d) => {
          const isSelected = selectedDifficulty === d;
          const style = d === 'All'
            ? { color: isSelected ? '#2dd4bf' : '#8b94a0', bg: isSelected ? 'rgba(45, 212, 191, 0.12)' : 'transparent', border: isSelected ? '#2dd4bf' : '#1c2127' }
            : { color: isSelected ? DIFF_STYLES[d].color : '#8b94a0', bg: isSelected ? DIFF_STYLES[d].bg : 'transparent', border: isSelected ? DIFF_STYLES[d].color : '#1c2127' };

          return (
            <button
              key={d}
              onClick={() => onSelectDifficulty(d)}
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: 7,
                cursor: 'pointer',
                border: `1px solid ${style.border}`,
                background: style.bg,
                color: style.color,
                transition: 'all 0.15s ease',
              }}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* Category Dropdown Filter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Filter size={14} color="#6b7480" />
        <select
          value={selectedCategory}
          onChange={(e) => onSelectCategory(e.target.value)}
          style={{
            background: '#12151a',
            border: '1px solid #1c2127',
            borderRadius: 7,
            color: selectedCategory === 'All Categories' ? '#8b94a0' : '#2dd4bf',
            fontSize: 12.5,
            fontWeight: 500,
            padding: '6px 12px',
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          {availableCategories.map((cat) => (
            <option key={cat} value={cat} style={{ background: '#0e1114', color: '#e6e8eb' }}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Expand All / Collapse All Buttons */}
      {(onExpandAll || onCollapseAll) && (
        <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
          {onExpandAll && (
            <button
              onClick={onExpandAll}
              title="Expand all sections"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12,
                padding: '6px 11px',
                borderRadius: 7,
                cursor: 'pointer',
                border: '1px solid #1c2127',
                background: 'transparent',
                color: '#8b94a0',
                transition: 'all 0.15s ease',
              }}
            >
              <ChevronsDown size={14} /> Expand all
            </button>
          )}

          {onCollapseAll && (
            <button
              onClick={onCollapseAll}
              title="Collapse all sections"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12,
                padding: '6px 11px',
                borderRadius: 7,
                cursor: 'pointer',
                border: '1px solid #1c2127',
                background: 'transparent',
                color: '#8b94a0',
                transition: 'all 0.15s ease',
              }}
            >
              <ChevronsUp size={14} /> Collapse all
            </button>
          )}
        </div>
      )}
    </div>
  );
};
