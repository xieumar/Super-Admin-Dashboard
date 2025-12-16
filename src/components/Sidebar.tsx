import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  BarChart3, 
  Settings, 
  FileText,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';
import type { Page } from '../App';

interface SidebarProps {
  currentPage?: Page;
  onNavigate?: (page: Page) => void;
}

const navItems: Array<{ icon: typeof LayoutDashboard; label: string; page: Page }> = [
  { icon: LayoutDashboard, label: 'Dashboard', page: 'dashboard' },
  { icon: Users, label: 'Users', page: 'users' },
  { icon: CreditCard, label: 'Credits', page: 'credits' },
  { icon: BarChart3, label: 'Analytics', page: 'analytics' },
  { icon: FileText, label: 'Reports', page: 'reports' },
  { icon: Shield, label: 'Security', page: 'security' },
  { icon: Settings, label: 'Settings', page: 'settings' },
];

export function Sidebar({ currentPage = 'dashboard', onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside 
      className={cn(
        "relative bg-[#303073] border-r border-white/10 flex flex-col transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3 ">
          <div className="size-8 rounded-lg bg-[#7141F8] flex items-center justify-center flex-shrink-0">
            <Shield className="size-5 text-white" />
          </div>
          {!isCollapsed && (
            <span className="text-white tracking-tight">
              Super Admin
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page;
          return (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => onNavigate?.(item.page)}
              className={cn(
                "w-full justify-start gap-3 text-white/80 hover:text-white hover:bg-white/10",
                "transition-all duration-200 focus-visible:ring-white/40",
                isActive && "bg-white/15 text-white font-medium shadow-sm",
                isCollapsed && "justify-center"
              )}
            >
              <Icon className="size-5 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="px-3 py-4 border-t border-white/10">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "w-full text-white/60 hover:text-white hover:bg-white/10",
            isCollapsed && "justify-center"
          )}
        >
          {isCollapsed ? (
            <ChevronRight className="size-4" />
          ) : (
            <>
              <ChevronLeft className="size-4 mr-2" />
              Collapse
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}