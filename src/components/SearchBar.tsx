import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search problem name, category, or slug...',
}) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: '#12151a',
      border: '1px solid #1c2127',
      borderRadius: 8,
      padding: '8px 14px',
      flex: '1 1 280px',
      maxWidth: 420,
      transition: 'border-color 0.2s',
    }}>
      <Search size={16} color="#5b6470" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: '#e6e8eb',
          fontSize: 13.5,
          width: '100%',
          fontFamily: 'inherit',
        }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#5b6470',
            cursor: 'pointer',
            padding: 2,
            display: 'flex',
          }}
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
};
