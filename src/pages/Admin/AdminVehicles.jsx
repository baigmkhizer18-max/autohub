import { useState } from 'react';
import { DEMO_CARS } from '../../data/demoCars';

export default function AdminVehicles() {
  const [search, setSearch] = useState('');
  const filtered = DEMO_CARS.filter((c) =>
    `${c.title} ${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">Manage Vehicles</h1>
        <input
          type="text"
          placeholder="Search inventory..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#D9E2EC] dark:border-white/10 text-[#486581]">
              <th className="p-3.5">Vehicle</th>
              <th className="p-3.5">Brand</th>
              <th className="p-3.5">Year</th>
              <th className="p-3.5">Price</th>
              <th className="p-3.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((car) => (
              <tr key={car.id} className="border-b border-[#D9E2EC]/50 dark:border-white/10">
                <td className="p-3.5 font-semibold text-[#0B2545] dark:text-white">{car.title}</td>
                <td className="p-3.5">{car.brand}</td>
                <td className="p-3.5">{car.year}</td>
                <td className="p-3.5">PKR {Number(car.price).toLocaleString()}</td>
                <td className="p-3.5">{car.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
