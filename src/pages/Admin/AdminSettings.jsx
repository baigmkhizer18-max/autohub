import { BODY_TYPES, CAR_BRANDS, CATEGORIES } from '../../config/constants';

export default function AdminSettings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Brands, Categories &amp; Settings</h1>
        <p className="text-xs text-[#5E5950]">Overview of active Pakistani-market brands and categories permitted in Auto Hub.</p>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
        <h2 className="font-heading font-bold text-lg text-[#202020]">Active Brands ({CAR_BRANDS.length})</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CAR_BRANDS.map((b) => (
            <div key={b.name} className="p-3.5 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0]">
              <div className="font-heading font-bold text-sm text-[#202020]">{b.name}</div>
              <div className="text-[11px] text-[#5E5950]">{b.country}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-3">
          <h2 className="font-heading font-bold text-lg text-[#202020]">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <span key={c} className="px-3 py-1.5 rounded-full bg-[#E6E0D5] border border-[#D5CEC0] text-xs font-semibold text-[#202020]">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-3">
          <h2 className="font-heading font-bold text-lg text-[#202020]">Body Types</h2>
          <div className="flex flex-wrap gap-2">
            {BODY_TYPES.map((b) => (
              <span key={b} className="px-3 py-1.5 rounded-full bg-[#E6E0D5] text-xs font-semibold text-[#202020]">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
