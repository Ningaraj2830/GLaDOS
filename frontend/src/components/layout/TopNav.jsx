import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, Search, UserCircle, HelpCircle } from 'lucide-react';
import { MobileNavTrigger } from './Sidebar';

export default function TopNav({ onOpenMobileMenu }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setUserMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-[64px] bg-[#0a0a0b]/80 backdrop-blur-md border-b border-[#26262b] z-[200]">
      <div className="flex items-center justify-between h-full px-4 md:px-6">
        <div className="flex items-center gap-4">
          <MobileNavTrigger onOpenMobileMenu={onOpenMobileMenu} />
          <div className="hidden md:flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="text-xs font-medium text-[#71717a]">System online</span>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-[400px] ml-8">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              placeholder="Search opportunities, profiles, skills..."
              className="w-full pl-9 pr-3 py-1.5 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="p-2 text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a] rounded-md transition-colors hidden md:block"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
          <button
            className="p-2 text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a] rounded-md transition-colors hidden md:block"
            aria-label="Help"
          >
            <HelpCircle size={18} />
          </button>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="relative p-2 text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#17171a] rounded-md transition-colors"
            aria-label="User menu"
          >
            <UserCircle size={24} />
            {userMenuOpen && (
              <span className="absolute -right-2 -top-2 w-2 h-2 rounded-full bg-[#ef4444] border-2 border-[#0a0a0b]" />
            )}
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-[#17171a] border border-[#26262b] rounded-lg shadow-lg py-2 z-[300]">
              <div className="px-4 py-2 border-b border-[#26262b]">
                <p className="text-sm font-medium text-[#ffffff]">User Profile</p>
                <p className="text-xs text-[#71717a]">glados.local</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-between px-4 py-2 text-sm text-[#a1a1aa] hover:bg-[#1e1e22] hover:text-[#ffffff] transition-colors"
              >
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
