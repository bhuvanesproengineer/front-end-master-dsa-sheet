import React from 'react';
import { DashboardStats, TabType } from '../types';

interface StatisticsProps {
  stats: DashboardStats | null;
  activeTab: TabType;
}

const TAB_TITLES: Record<TabType, string> = {
  neetcode: 'NeetCode 250',
  common: 'Common Problems',
  striver: 'Striver 474',
  'only-neetcode': 'Only NeetCode',
  'only-striver': 'Only Striver',
};

export const Statistics: React.FC<StatisticsProps> = ({ stats, activeTab }) => {
  if (!stats) return null;

  // Active Tab Metrics
  let metricKey: keyof DashboardStats = 'neetcode';
  if (activeTab === 'common') metricKey = 'common';
  if (activeTab === 'striver') metricKey = 'striver';
  if (activeTab === 'only-neetcode') metricKey = 'onlyNeetcode';
  if (activeTab === 'only-striver') metricKey = 'onlyStriver';

  const currentMetric = stats[metricKey] || { completed: 0, total: 0 };
  const solved = currentMetric.completed;
  const total = currentMetric.total;
  const remaining = Math.max(0, total - solved);
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <div style={{
      maxWidth: 1280,
      margin: '20px auto 0',
      padding: '0 24px',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 14,
      }}>
        {/* Active Tab Progress Card */}
        <div style={{
          background: 'rgba(14, 17, 20, 0.85)',
          border: '1px solid #1c2127',
          borderRadius: 12,
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          gridColumn: 'span 2',
        }}>
          <div style={{
            position: 'relative',
            width: 50,
            height: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg width="50" height="50" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#1c2127"
                strokeWidth="3.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="3.5"
                strokeDasharray={`${pct}, 100`}
                style={{ transition: 'stroke-dasharray 0.5s ease' }}
              />
            </svg>
            <span className="mono" style={{
              position: 'absolute',
              fontSize: 11.5,
              fontWeight: 700,
              color: '#2dd4bf',
            }}>
              {pct}%
            </span>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div style={{ fontSize: 13.5, color: '#e6e8eb', fontWeight: 600 }}>
                {TAB_TITLES[activeTab]} Progress
              </div>
              <div className="mono" style={{ fontSize: 13, color: '#2dd4bf', fontWeight: 600 }}>
                {solved} / {total} solved
              </div>
            </div>

            <div style={{ width: '100%', height: 6, background: '#1c2127', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{
                width: `${pct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #2dd4bf, #22c55e)',
                transition: 'width 0.4s ease',
              }} />
            </div>

            <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 11.5, color: '#6b7480' }}>
              <span>Completed: <strong style={{ color: '#3ecf8e' }}>{solved}</strong></span>
              <span>Remaining: <strong style={{ color: '#e3b341' }}>{remaining}</strong></span>
            </div>
          </div>
        </div>

        {/* Sheet Metrics Breakdown Cards */}
        <div style={{
          background: 'rgba(14, 17, 20, 0.85)',
          border: '1px solid #1c2127',
          borderRadius: 12,
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: 11.5, color: '#6b7480', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Main Sheets
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span>NeetCode 250:</span>
            <strong className="mono" style={{ color: '#2dd4bf' }}>
              {stats.neetcode.completed}/{stats.neetcode.total}
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginTop: 4 }}>
            <span>Striver 474:</span>
            <strong className="mono" style={{ color: '#a78bfa' }}>
              {stats.striver.completed}/{stats.striver.total}
            </strong>
          </div>
        </div>

        <div style={{
          background: 'rgba(14, 17, 20, 0.85)',
          border: '1px solid #1c2127',
          borderRadius: 12,
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: 11.5, color: '#6b7480', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Filtered Views
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span>Common Problems:</span>
            <strong className="mono" style={{ color: '#60a5fa' }}>
              {stats.common.completed}/{stats.common.total}
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginTop: 4 }}>
            <span>Only NC / Only Striver:</span>
            <strong className="mono" style={{ color: '#8b94a0' }}>
              {stats.onlyNeetcode.completed} / {stats.onlyStriver.completed}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};
