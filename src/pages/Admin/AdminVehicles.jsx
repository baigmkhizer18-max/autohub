import { useEffect, useMemo, useState } from 'react';
import { Check, Edit2, Plus, Search, Trash2, X } from 'lucide-react';
import { createCar, deleteCar, fetchCars, updateCar } from '../../services/carService';
import { useToast } from '../../contexts/ToastContext';
import { BODY_TYPES, CAR_BRANDS, CITIES, FUEL_TYPES, TRANSMISSIONS, VEHICLE_STATUSES } from '../../config/constants';
import { formatPKR } from '../../utils/formatters';
import ConfirmModal from '../../components/common/ConfirmModal';
import Button from '../../components/common/Button';

const PAGE_SIZE = 10;

const EMPTY_FORM = {
  brand: 'Toyota',
  model: '',
  year: 2022,
  price: '',
  mileage: '',
  engine_capacity: '1800 cc',
  horsepower: '',
  transmission: 'Automatic',
  fuel_type: 'Petrol',
  body_type: 'Sedan',
  exterior_color: 'Super White',
  registration_city: 'Lahore',
  status: 'Available',
  is_featured: false,
  description: '',
};

export default function AdminVehicles() {
  const { addToast } = useToast();
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadCars = async () => {
    const res = await fetchCars({ includeAll: true });
    setCars(Array.isArray(res?.data) ? res.data : []);
  };

  useEffect(() => {
    loadCars();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cars.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (q && !`${c.title} ${c.brand} ${c.model} ${c.registration_city}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cars, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (car) => {
    setEditingId(car.id);
    setForm({
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      engine_capacity: car.engine_capacity,
      horsepower: car.horsepower || '',
      transmission: car.transmission,
      fuel_type: car.fuel_type,
      body_type: car.body_type || 'Sedan',
      exterior_color: car.exterior_color || '',
      registration_city: car.registration_city || 'Lahore',
      status: car.status || 'Available',
      is_featured: Boolean(car.is_featured),
      description: car.description || '',
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        title: `${form.brand} ${form.model} ${form.year}`,
        price: Number(form.price),
        year: Number(form.year),
        mileage: Number(form.mileage) || 0,
      };
      if (editingId) {
        await updateCar(editingId, payload);
        addToast('Vehicle updated successfully.', 'success');
      } else {
        await createCar(payload);
        addToast('Vehicle added to inventory.', 'success');
      }
      setShowModal(false);
      await loadCars();
    } catch (err) {
      addToast(err?.message || 'Error saving vehicle.', 'error');
    }
  };

  const handleQuickStatus = async (carId, status) => {
    await updateCar(carId, { status });
    addToast(`Vehicle marked as ${status}.`, 'success');
    await loadCars();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteCar(deleteTarget.id);
    addToast('Vehicle removed.', 'success');
    setDeleteTarget(null);
    await loadCars();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Manage Cars</h1>
          <p className="text-xs text-[#5E5950]">{filtered.length} vehicles matching filters</p>
        </div>
        <Button variant="accent" size="sm" onClick={openAdd}>
          <Plus className="w-4 h-4" /> Add New Car
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#5E5950] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search car, brand, model, or city..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-warm bg-white pl-10 pr-3 py-2.5 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="input-warm bg-white sm:w-44 px-3 py-2.5 text-sm"
        >
          <option value="All">All Statuses</option>
          {VEHICLE_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white border border-[#D5CEC0]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#D5CEC0] bg-[#F4F1EC] text-xs uppercase text-[#5E5950]">
              <th className="p-3.5">Vehicle</th>
              <th className="p-3.5">Brand</th>
              <th className="p-3.5">Year</th>
              <th className="p-3.5">Price</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((car) => (
              <tr key={car.id} className="border-b border-[#D5CEC0]/60 hover:bg-[#F4F1EC]/60">
                <td className="p-3.5 font-semibold text-[#202020]">
                  {car.title}
                  {car.is_featured && (
                    <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-[#E6E0D5] text-[#202020]">
                      Featured
                    </span>
                  )}
                </td>
                <td className="p-3.5 text-[#5E5950]">{car.brand}</td>
                <td className="p-3.5 text-[#5E5950]">{car.year}</td>
                <td className="p-3.5 font-medium text-[#202020]">{formatPKR(car.price)}</td>
                <td className="p-3.5">
                  <select
                    value={car.status}
                    onChange={(e) => handleQuickStatus(car.id, e.target.value)}
                    className="px-2 py-1 rounded-lg border border-[#D5CEC0] bg-[#F4F1EC] text-xs font-semibold"
                  >
                    {VEHICLE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-3.5 text-right">
                  <div className="inline-flex gap-1.5">
                    {car.status === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(car.id, 'Available')}
                        title="Approve"
                        className="p-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEdit(car)}
                      aria-label="Edit car"
                      className="p-2 rounded-lg border border-[#D5CEC0] hover:bg-[#E6E0D5] cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(car)}
                      aria-label="Delete car"
                      className="p-2 rounded-lg border border-[#D5CEC0] text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#5E5950]">
          <span>Page {safePage} of {totalPages}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={safePage === 1} onClick={() => setPage((p) => p - 1)}>Prev</Button>
            <Button variant="outline" size="sm" disabled={safePage === totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="w-full max-w-xl rounded-2xl bg-white border border-[#D5CEC0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-xl text-[#202020]">
                {editingId ? 'Edit Vehicle' : 'Add New Car'}
              </h2>
              <button type="button" onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-[#E6E0D5] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-warm px-3 py-2 text-sm">
                {CAR_BRANDS.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
              </select>
              <input required placeholder="Model *" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="input-warm px-3 py-2 text-sm" />
              <input required type="number" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="input-warm px-3 py-2 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required type="number" placeholder="Price (PKR)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-warm px-3 py-2 text-sm" />
              <input type="number" placeholder="Mileage" value={form.mileage} onChange={(e) => setForm({ ...form, mileage: e.target.value })} className="input-warm px-3 py-2 text-sm" />
              <input placeholder="Engine cc" value={form.engine_capacity} onChange={(e) => setForm({ ...form, engine_capacity: e.target.value })} className="input-warm px-3 py-2 text-sm" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <select value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} className="input-warm px-3 py-2 text-sm">
                {TRANSMISSIONS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={form.fuel_type} onChange={(e) => setForm({ ...form, fuel_type: e.target.value })} className="input-warm px-3 py-2 text-sm">
                {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
              <select value={form.body_type} onChange={(e) => setForm({ ...form, body_type: e.target.value })} className="input-warm px-3 py-2 text-sm">
                {BODY_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={form.registration_city} onChange={(e) => setForm({ ...form, registration_city: e.target.value })} className="input-warm px-3 py-2 text-sm">
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-[#202020]">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
              Feature this vehicle on homepage
            </label>
            <textarea rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-warm px-3 py-2 text-sm" />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button type="submit" variant="accent">{editingId ? 'Save Changes' : 'Create Listing'}</Button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Vehicle"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
