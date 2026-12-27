import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Car,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/vehicles', label: 'Manage Cars', icon: Car },
  { to: '/admin/submissions', label: 'Submissions', icon: ClipboardCheck },
  { to: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { to: '/admin/customers', label: 'Users', icon: Users },
  { to: '/admin/settings', label: 'Brands & Settings', icon: Settings },
];

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { signOut, profile } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const navClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#202020] text-white'
        : 'text-[#5E5950] hover:text-[#202020] hover:bg-[#E6E0D5]/60'
    }`;

  const handleLogout = async () => {
    await signOut();
    addToast('Signed out from Admin panel.', 'success');
    navigate('/');
  };

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="space-y-6">
        <div>
          <Link to="/" className="flex items-center gap-2.5 px-2 py-1 font-heading font-extrabold text-lg text-[#202020]">
            <span className="p-2 rounded-xl bg-[#202020] text-[#E6E0D5]">
              <Car className="w-4 h-4" />
            </span>
            <span>
              AUTO <span className="text-[#202020]">ADMIN</span>
            </span>
          </Link>
          <p className="text-[11px] text-[#5E5950] px-2 mt-1">
            Signed in as {profile?.full_name || 'Administrator'}
          </p>
        </div>

        <nav className="space-y-1">
          {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={navClass}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-[#D5CEC0]">
        <Link
          to="/"
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#5E5950] hover:text-[#202020] hover:bg-[#E6E0D5]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#E6E0D5] text-[#202020]">
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-white border-b border-[#D5CEC0]">
        <span className="font-heading font-extrabold text-base text-[#202020]">
          AUTO <span className="text-[#202020]">ADMIN</span>
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="p-2 rounded-lg text-[#202020] hover:bg-[#E6E0D5]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setMobileOpen(false)}>
          <aside className="w-64 h-full bg-white p-5 border-r border-[#D5CEC0]" onClick={(e) => e.stopPropagation()}>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-64 shrink-0 bg-white border-r border-[#D5CEC0] p-5 hidden md:block min-h-screen sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      <main className="flex-1 p-5 sm:p-7 lg:p-9 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
