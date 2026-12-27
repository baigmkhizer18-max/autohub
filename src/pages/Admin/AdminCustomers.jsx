import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function AdminCustomers() {
  const { getAllUsers, updateUserRole } = useAuth();
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllUsers().then((list) => setUsers(Array.isArray(list) ? list : []));
  }, [getAllUsers]);

  const filtered = users.filter((u) =>
    `${u.full_name} ${u.email} ${u.role}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Manage Users</h1>
          <p className="text-xs text-[#5E5950]">{users.length} registered accounts</p>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-warm bg-white sm:w-64 px-3.5 py-2 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white border border-[#D5CEC0]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#D5CEC0] bg-[#F4F1EC] text-xs uppercase text-[#5E5950]">
              <th className="p-3.5">Name</th>
              <th className="p-3.5">Email</th>
              <th className="p-3.5">Phone</th>
              <th className="p-3.5">Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-[#D5CEC0]/60">
                <td className="p-3.5 font-semibold text-[#202020]">{u.full_name}</td>
                <td className="p-3.5 text-[#5E5950]">{u.email}</td>
                <td className="p-3.5 text-[#5E5950]">{u.phone || '—'}</td>
                <td className="p-3.5">
                  <select
                    value={u.role}
                    onChange={async (e) => {
                      const next = await updateUserRole(u.id, e.target.value);
                      setUsers(next);
                      addToast(`Updated ${u.full_name}'s role to ${e.target.value}.`, 'success');
                    }}
                    className="px-2.5 py-1 rounded-lg border border-[#D5CEC0] bg-[#F4F1EC] text-xs font-semibold capitalize"
                  >
                    <option value="customer">customer</option>
                    <option value="seller">seller</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
