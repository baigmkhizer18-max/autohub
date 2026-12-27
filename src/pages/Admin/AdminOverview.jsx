import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, CheckCircle2, Clock, PackageCheck, Users } from 'lucide-react';
import { fetchCars } from '../../services/carService';
import { fetchSubmissions } from '../../services/inquiryService';
import { useAuth } from '../../contexts/AuthContext';
import { formatPKR } from '../../utils/formatters';

export default function AdminOverview() {
  const { getAllUsers } = useAuth();
  const [cars, setCars] = useState([]);
  const [users, setUsers] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetchCars({ includeAll: true }).then((res) => setCars(Array.isArray(res?.data) ? res.data : []));
    getAllUsers().then((list) => setUsers(Array.isArray(list) ? list : []));
    fetchSubmissions().then((list) => setSubmissions(Array.isArray(list) ? list : []));
  }, [getAllUsers]);

  const activeCount = cars.filter((c) => c.status === 'Available').length;
  const pendingCount =
    cars.filter((c) => c.status === 'Pending').length +
    submissions.filter((s) => s.status === 'Pending').length;
  const soldCount = cars.filter((c) => c.status === 'Sold').length;

  const stats = [
    { label: 'Registered Users', value: users.length, icon: Users },
    { label: 'Total Cars', value: cars.length, icon: Car },
    { label: 'Active Listings', value: activeCount, icon: CheckCircle2 },
    { label: 'Pending Listings', value: pendingCount, icon: Clock },
    { label: 'Sold Vehicles', value: soldCount, icon: PackageCheck },
  ];

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
          Dashboard Overview
        </span>
        <h1 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
          Welcome Back, Admin
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
            <span className="w-9 h-9 rounded-xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center mb-3">
              <Icon className="w-4 h-4" />
            </span>
            <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#202020]">
              {value}
            </div>
            <div className="text-xs text-[#5E5950] mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Listings */}
        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-[#202020]">Recent Car Listings</h2>
            <Link to="/admin/vehicles" className="text-xs font-semibold text-[#202020] inline-flex items-center gap-1 hover:underline">
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {cars.slice(0, 5).map((car) => (
              <div key={car.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#E6E0D5]">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#202020] truncate">{car.title}</div>
                  <div className="text-xs text-[#5E5950]">{car.registration_city} • {formatPKR(car.price)}</div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#D5CEC0] text-[#202020] shrink-0">
                  {car.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-[#202020]">Recent Registrations</h2>
            <Link to="/admin/customers" className="text-xs font-semibold text-[#202020] inline-flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {users.slice(0, 5).map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#E6E0D5]">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#202020] truncate">{u.full_name}</div>
                  <div className="text-xs text-[#5E5950] truncate">{u.email}</div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E6E0D5] text-[#202020] capitalize shrink-0">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
