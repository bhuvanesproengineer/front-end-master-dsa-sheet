import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';

import { TabType, Difficulty, UnifiedProblem, DashboardStats } from './types';
import { api } from './services/api';
import { Navbar } from './components/Navbar';
import { Statistics } from './components/Statistics';
import { SearchBar } from './components/SearchBar';
import { Filters } from './components/Filters';
import { CategorySection } from './components/CategorySection';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorScreen } from './components/ErrorScreen';
import { getProblemTitle, getLeetCodeUrl } from './utils/comparison';

// Main Protected Dashboard Component (Preserves existing UI & components)
const DashboardView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('neetcode');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [problems, setProblems] = useState<UnifiedProblem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All Categories');

  // Collapse / Expand state for sections (Collapsed by default)
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());

  // Load stats and active tab problems from API
  const loadData = useCallback(async (tab: TabType) => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, problemsData] = await Promise.all([
        api.getStats(),
        api.getProblems(tab),
      ]);
      setStats(statsData);
      setProblems(problemsData);
    } catch (err: any) {
      console.error('Error fetching DSA sheet data:', err);
      setError(err.response?.data?.error || err.message || 'Failed to connect to backend server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(activeTab);
  }, [activeTab, loadData]);

  // Handle Tab Switch
  const handleSelectTab = (tab: TabType) => {
    setActiveTab(tab);
    setSearchQuery('');
    setDifficultyFilter('All');
    setCategoryFilter('All Categories');
    setOpenSections(new Set()); // Collapse all by default on tab switch
  };

  // Optimistic toggle completion progress
  const handleToggleComplete = async (url: string, source: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;

    // Optimistically update local problem list for current view
    setProblems((prev) =>
      prev.map((p) => {
        const pUrl = getLeetCodeUrl(p);
        if (pUrl === url) {
          return { ...p, completed: newStatus };
        }
        return p;
      })
    );

    try {
      await api.toggleProgress(url, source, newStatus);
      // Re-sync per-tab stats in background
      const updatedStats = await api.getStats();
      setStats(updatedStats);
    } catch (err) {
      console.error('Failed to sync progress with backend:', err);
      // Rollback on error
      setProblems((prev) =>
        prev.map((p) => {
          const pUrl = getLeetCodeUrl(p);
          if (pUrl === url) {
            return { ...p, completed: currentStatus };
          }
          return p;
        })
      );
      const rolledBackStats = await api.getStats();
      setStats(rolledBackStats);
    }
  };

  // Handle Reset All Progress
  const handleResetProgress = async () => {
    if (!window.confirm('Are you sure you want to reset all completed problems progress across all tabs?')) {
      return;
    }

    try {
      await api.resetProgress();
      await loadData(activeTab);
    } catch (err: any) {
      alert('Failed to reset progress: ' + (err.message || 'Server error'));
    }
  };

  // Collect available categories for the current tab problems
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    problems.forEach((p) => {
      const cat = (p as any).category || (p as any).topic || (p as any).step_title || 'Uncategorized';
      if (typeof cat === 'string' && cat.trim()) {
        set.add(cat.trim());
      }
    });
    return Array.from(set);
  }, [problems]);

  // Combined Search & Filter filtering logic
  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return problems.filter((problem) => {
      const title = getProblemTitle(problem).toLowerCase();
      const slug = ((problem as any).slug || '').toLowerCase();
      const category = ((problem as any).category || (problem as any).topic || (problem as any).step_title || '').toLowerCase();
      const difficulty = problem.difficulty;

      // Search matching (Name, Category, or Slug)
      const matchesSearch = !q || title.includes(q) || category.includes(q) || slug.includes(q);

      // Difficulty matching
      const matchesDifficulty = difficultyFilter === 'All' || difficulty === difficultyFilter;

      // Category matching
      const matchesCategory =
        categoryFilter === 'All Categories' ||
        category.includes(categoryFilter.toLowerCase());

      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [problems, searchQuery, difficultyFilter, categoryFilter]);

  // Group filtered problems into categories or steps
  const groupedSections = useMemo(() => {
    const map = new Map<string, UnifiedProblem[]>();

    filteredProblems.forEach((problem) => {
      let groupKey = 'General Problems';

      if ((problem as any).category) {
        groupKey = (problem as any).category;
      } else if ((problem as any).step_title && (problem as any).sub_step_title) {
        groupKey = `Step ${(problem as any).step || ''}: ${(problem as any).step_title} › ${(problem as any).sub_step_title}`;
      } else if ((problem as any).topic) {
        groupKey = (problem as any).topic;
      }

      if (!map.has(groupKey)) {
        map.set(groupKey, []);
      }
      map.get(groupKey)!.push(problem);
    });

    return Array.from(map.entries()).map(([title, items]) => ({ title, items }));
  }, [filteredProblems]);

  // Expand / Collapse all handlers
  const handleExpandAll = () => {
    setOpenSections(new Set(groupedSections.map((s) => s.title)));
  };

  const handleCollapseAll = () => {
    setOpenSections(new Set());
  };

  const handleToggleSection = (title: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0b0d10', color: '#e6e8eb' }}>
      {/* Sticky Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onResetProgress={handleResetProgress}
        metrics={stats || undefined}
        stats={stats}
      />

      {/* Per-Tab Contextual Statistics Bar */}
      <Statistics stats={stats} activeTab={activeTab} />

      {/* Main Content Area */}
      <main style={{ maxWidth: 1280, margin: '24px auto', padding: '0 24px 60px' }}>
        {/* Controls Toolbar: Search, Filters, Expand All & Collapse All */}
        <div style={{
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
          background: 'rgba(14, 17, 20, 0.6)',
          border: '1px solid #1c2127',
          borderRadius: 12,
          padding: '12px 18px',
        }}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />

          <Filters
            selectedDifficulty={difficultyFilter}
            onSelectDifficulty={setDifficultyFilter}
            selectedCategory={categoryFilter}
            onSelectCategory={setCategoryFilter}
            categories={availableCategories}
            onExpandAll={handleExpandAll}
            onCollapseAll={handleCollapseAll}
          />
        </div>

        {/* Content Render States */}
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorScreen message={error} onRetry={() => loadData(activeTab)} />
        ) : filteredProblems.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#6b7480',
            border: '1px solid #1c2127',
            borderRadius: 12,
            background: '#0e1114',
          }}>
            <p style={{ fontSize: 15, fontWeight: 500, margin: '0 0 6px 0' }}>
              No matching problems found
            </p>
            <p style={{ fontSize: 13, margin: 0 }}>
              Try refining your search keyword or clearing difficulty/category filters.
            </p>
          </div>
        ) : (
          <div>
            {groupedSections.map(({ title, items }) => (
              <CategorySection
                key={title}
                title={title}
                problems={items}
                onToggleComplete={handleToggleComplete}
                isOpen={openSections.has(title)}
                onToggleOpen={() => handleToggleSection(title)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Dashboard Route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardView />
              </ProtectedRoute>
            }
          />

          {/* Fallback Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
