import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Target,
  GitBranch,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/profile', label: 'My Profile', icon: User },
  { path: '/opportunities', label: 'Opportunities', icon: Briefcase },
  { path: '/recommendations', label: 'Recommended for Me', icon: Target },
  { path: '/skill-gaps', label: 'Skill Gaps', icon: GitBranch },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-${500} transition-transform duration-300 ${
        collapsed
          ? 'translate-x-[-100%]'
          : isOpen
          ? 'translate-x-0'
          : 'translate-x-[-100%]'
      }`}
    >
      <div className="flex flex-col h-full bg-[#0a0a0b] border-r border-[#26262b]">
        <div className="flex items-center justify-between h-[64px] px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-[#6366f1] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            {!collapsed && (
              <span className="font-bold text-lg tracking-tight">GLaDOS</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="md:hidden text-[#a1a1aa] hover:text-[#ffffff]"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                className={`flex items-center gap-3 w-full px-6 py-3 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#6366f1]/10 text-[#6366f1] border-r-2 border-[#6366f1]'
                    : 'text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a]'
                }`}
              >
                <Icon size={18} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-[#26262b]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#a1a1aa] hover:text-[#ffffff] rounded-md hover:bg-[#17171a] transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}

export function DesktopSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="hidden md:flex flex-col w-[260px] bg-[#0a0a0b] border-r border-[#26262b]">
      <div className="flex items-center justify-between h-[64px] px-6 border-b border-[#26262b]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[#6366f1] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight">GLaDOS</span>
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 w-full px-6 py-3 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#6366f1]/10 text-[#6366f1] border-r-2 border-[#6366f1]'
                  : 'text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a]'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-[#26262b]">
        <div className="text-xs font-medium text-[#71717a] uppercase tracking-wider mb-3">Version 0.1.0</div>
      </div>
    </aside>
  );
}

export function MobileNavTrigger({ onOpen }) {
  return (
    <button
      onClick={onOpen}
      className="md:hidden p-2 text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a] rounded-md transition-colors"
      aria-label="Open menu"
    >
      <Menu size={20} />
    </button>
  );
}
