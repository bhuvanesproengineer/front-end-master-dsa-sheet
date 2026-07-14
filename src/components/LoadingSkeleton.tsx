import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div style={{ padding: '10px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {[1, 2, 3].map((group) => (
        <div key={group} style={{ border: '1px solid #1c2127', borderRadius: 10, overflow: 'hidden' }}>
          {/* Group header skeleton */}
          <div style={{ padding: '14px 18px', background: '#0e1114', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="skeleton" style={{ width: 180, height: 18 }} />
            <div className="skeleton" style={{ width: 100, height: 8 }} />
          </div>
          {/* Row items skeleton */}
          {[1, 2, 3, 4].map((item) => (
            <div key={item} style={{ padding: '12px 18px', borderTop: '1px solid #14181d', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="skeleton" style={{ width: 20, height: 20, borderRadius: 5 }} />
              <div className="skeleton" style={{ flex: 1, height: 16 }} />
              <div className="skeleton" style={{ width: 60, height: 22, borderRadius: 5 }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
