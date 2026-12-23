import { DEMO_CARS } from '../../data/demoCars';

export default function AdminOverview() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">Admin Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <div className="text-sm text-[#486581] dark:text-[#9FB3C8]">Total Vehicles</div>
          <div className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mt-1">{DEMO_CARS.length}</div>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <div className="text-sm text-[#486581] dark:text-[#9FB3C8]">Featured Vehicles</div>
          <div className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mt-1">
            {DEMO_CARS.filter((c) => c.is_featured).length}
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <div className="text-sm text-[#486581] dark:text-[#9FB3C8]">Available</div>
          <div className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mt-1">
            {DEMO_CARS.filter((c) => c.status === 'Available').length}
          </div>
        </div>
      </div>
    </div>
  );
}
