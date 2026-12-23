import { Link, NavLink, Outlet } from 'react-router-dom';
import { Car, LayoutDashboard, MessageSquare, Settings, Users } from 'lucide-react';

export default function AdminLayout() {
  const navClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
      isActive
        ? 'bg-[#0B2545] text-white dark:bg-[#D9E2EC] dark:text-[#0B2545]'
        : 'text-[#172B40] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10'
    }`;

  return (
    <div className="min-h-screen flex bg-[#F4F7FA] dark:bg-[#07111F]">
      <aside className="w-64 shrink-0 bg-white dark:bg-[#10243A] border-r border-[#D9E2EC] dark:border-white/10 p-4 hidden md:flex flex-col justify-between">
        <div className="space-y-1">
          <Link to="/" className="font-heading font-extrabold text-xl text-[#0B2545] dark:text-white px-3 py-2 block mb-4">
            AUTO HUB ADMIN
          </Link>
          <NavLink to="/admin" end className={navClass}><LayoutDashboard className="w-4 h-4" /> Overview</NavLink>
          <NavLink to="/admin/vehicles" className={navClass}><Car className="w-4 h-4" /> Vehicles</NavLink>
          <NavLink to="/admin/inquiries" className={navClass}><MessageSquare className="w-4 h-4" /> Inquiries</NavLink>
          <NavLink to="/admin/customers" className={navClass}><Users className="w-4 h-4" /> Customers</NavLink>
          <NavLink to="/admin/settings" className={navClass}><Settings className="w-4 h-4" /> Settings</NavLink>
        </div>
        <Link to="/" className="text-xs text-[#486581] dark:text-[#9FB3C8] px-3 py-2 hover:underline">
          ← Back to Showroom
        </Link>
      </aside>
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
