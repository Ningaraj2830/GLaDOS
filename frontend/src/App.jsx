import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import DesktopSidebar from './components/layout/Sidebar';
import TopNav from './components/layout/TopNav';
import Dashboard from './pages/dashboard/Dashboard';
import Profile from './pages/profile/Profile';
import Opportunities from './pages/opportunities/Opportunities';
import Recommendations from './pages/recommendations/Recommendations';
import SkillGaps from './pages/skill-gaps/SkillGaps';
import Settings from './pages/settings/Settings';
import OpportunityDetail from './pages/opportunity-detail/OpportunityDetail';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isMobileMenuOpen = mobileMenuOpen && location.pathname !== '/';

  return (
    <div className="flex h-screen overflow-hidden">
      <DesktopSidebar />
      <TopNav onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      <main className="flex-1 overflow-y-auto bg-[#0a0a0b] pt-[64px] md:ml-[260px]">
        <div className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/opportunities/:id" element={<OpportunityDetail />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/skill-gaps" element={<SkillGaps />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
