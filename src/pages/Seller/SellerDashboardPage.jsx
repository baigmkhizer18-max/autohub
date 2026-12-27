import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, ImagePlus, MessageSquare, Plus, Trash2, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { createCar, deleteCar, fetchCars, updateCar, uploadCarImage } from '../../services/carService';
import { fetchInquiries, updateInquiryStatus } from '../../services/inquiryService';
import { BODY_TYPES, CAR_BRANDS, CITIES, FUEL_TYPES, TRANSMISSIONS } from '../../config/constants';
import { formatPKR } from '../../utils/formatters';
import ConfirmModal from '../../components/common/ConfirmModal';
import Button from '../../components/common/Button';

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
  condition: 'Used',
  description: '',
};

export default function SellerDashboardPage() {
  const { user, profile } = useAuth();
  const { addToast } = useToast();

  const [cars, setCars] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFiles, setImageFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [activeSection, setActiveSection] = useState('listings');

  const loadData = async () => {
    const res = await fetchCars({ includeAll: true });
    const all = Array.isArray(res?.data) ? res.data : [];
    const mine =
      profile?.role === 'admin'
        ? all
        : all.filter((c) => c.seller_id === user?.id || c.seller_email === user?.email);
    setCars(mine);

    const allInq = await fetchInquiries();
    setInquiries(allInq);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const counts = useMemo(
    () => ({
      active: cars.filter((c) => c.status === 'Available').length,
      pending: cars.filter((c) => c.status === 'Pending').length,
      sold: cars.filter((c) => c.status === 'Sold').length,
    }),
    [cars]
  );

  const filtered = useMemo(
    () => (statusFilter === 'All' ? cars : cars.filter((c) => c.status === statusFilter)),
    [cars, statusFilter]
  );

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageFiles([]);
    setShowForm(true);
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
      condition: car.condition || 'Used',
      description: car.description || '',
    });
    setImageFiles([]);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.model.trim() || !form.price) {
      addToast('Please enter model name and price.', 'error');
      return;
    }
    setSaving(true);
    try {
      const uploadedUrls = [];
      for (const file of imageFiles) {
        if (!file.type.startsWith('image/')) continue;
        if (file.size > 5 * 1024 * 1024) continue;
        const url = await uploadCarImage(file);
        uploadedUrls.push(url);
      }

      const payload = {
        ...form,
        title: `${form.brand} ${form.model} ${form.year}`,
        price: Number(form.price),
        year: Number(form.year),
        mileage: Number(form.mileage) || 0,
        seller_id: user?.id,
        seller_name: profile?.full_name || 'Seller',
        seller_email: user?.email,
        seller_phone: profile?.phone || '+92 300 0000000',
        status: editingId ? undefined : 'Pending',
      };

      if (editingId) {
        delete payload.status;
        await updateCar(editingId, payload, uploadedUrls.length ? uploadedUrls : null);
        addToast('Vehicle listing updated!', 'success');
      } else {
        await createCar(payload, uploadedUrls);
        addToast('Vehicle added and sent for admin approval!', 'success');
      }
      setShowForm(false);
      await loadData();
    } catch (err) {
      addToast(err?.message || 'Could not save listing.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (carId, status) => {
    await updateCar(carId, { status });
    addToast(`Listing marked as ${status}.`, 'success');
    await loadData();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteCar(deleteTarget.id);
    addToast('Listing deleted.', 'success');
    setDeleteTarget(null);
    await loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
            Seller Workspace
          </span>
          <h1 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
            Seller Dashboard
          </h1>
          <p className="text-sm text-[#5E5950]">Manage your vehicle listings and buyer inquiries.</p>
        </div>

        <Button variant="accent" onClick={openAdd}>
          <Plus className="w-4 h-4" /> Add New Vehicle
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
          <div className="text-xs text-[#5E5950]">Active Listings</div>
          <div className="font-heading font-extrabold text-3xl text-[#202020] mt-1">{counts.active}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
          <div className="text-xs text-[#5E5950]">Pending Approval</div>
          <div className="font-heading font-extrabold text-3xl text-[#202020] mt-1">{counts.pending}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
          <div className="text-xs text-[#5E5950]">Sold Vehicles</div>
          <div className="font-heading font-extrabold text-3xl text-[#202020] mt-1">{counts.sold}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
          <div className="text-xs text-[#5E5950]">Inquiries</div>
          <div className="font-heading font-extrabold text-3xl text-[#202020] mt-1">{inquiries.length}</div>
        </div>
      </div>

      {/* Section Switch */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setActiveSection('listings')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
            activeSection === 'listings' ? 'bg-[#202020] text-white' : 'bg-white border border-[#D5CEC0] text-[#5E5950]'
          }`}
        >
          My Listings ({cars.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('inquiries')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
            activeSection === 'inquiries' ? 'bg-[#202020] text-white' : 'bg-white border border-[#D5CEC0] text-[#5E5950]'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> Inquiries ({inquiries.length})
        </button>
      </div>

      {activeSection === 'listings' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['All', 'Available', 'Pending', 'Sold'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  statusFilter === st ? 'bg-[#202020] text-white' : 'bg-white border border-[#D5CEC0] text-[#5E5950]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-[#D5CEC0]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#D5CEC0] bg-[#F4F1EC] text-xs uppercase text-[#5E5950]">
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">City</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-[#5E5950]">
                      No listings found. Click “Add New Vehicle” to create one.
                    </td>
                  </tr>
                ) : (
                  filtered.map((car) => (
                    <tr key={car.id} className="border-b border-[#D5CEC0]/60">
                      <td className="p-4">
                        <Link to={`/cars/${car.slug}`} className="font-semibold text-[#202020] hover:text-[#202020]">
                          {car.title}
                        </Link>
                        <div className="text-xs text-[#5E5950]">{car.engine_capacity} • {car.transmission}</div>
                      </td>
                      <td className="p-4 font-medium text-[#202020]">{formatPKR(car.price)}</td>
                      <td className="p-4 text-[#5E5950]">{car.registration_city}</td>
                      <td className="p-4">
                        <select
                          value={car.status}
                          onChange={(e) => handleStatusChange(car.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg border border-[#D5CEC0] bg-[#F4F1EC] text-xs font-semibold text-[#202020]"
                        >
                          <option value="Available">Available</option>
                          <option value="Pending">Pending</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(car)}
                            aria-label="Edit listing"
                            className="p-2 rounded-lg border border-[#D5CEC0] hover:bg-[#E6E0D5] cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(car)}
                            aria-label="Delete listing"
                            className="p-2 rounded-lg border border-[#D5CEC0] text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-white border border-[#D5CEC0] text-[#5E5950]">
              No inquiries received yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div key={inq.id} className="p-5 rounded-2xl bg-white border border-[#D5CEC0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-heading font-bold text-[#202020]">{inq.customer_name} · {inq.phone}</div>
                  <div className="text-xs text-[#202020] font-medium">{inq.car_title || inq.inquiry_type}</div>
                  <p className="text-sm text-[#5E5950] mt-1">{inq.message}</p>
                </div>
                <select
                  value={inq.status}
                  onChange={async (e) => {
                    const updated = await updateInquiryStatus(inq.id, e.target.value);
                    setInquiries(updated);
                    addToast('Inquiry status updated.', 'success');
                  }}
                  className="px-3 py-2 rounded-xl border border-[#D5CEC0] bg-[#F4F1EC] text-xs font-semibold shrink-0"
                >
                  <option value="Pending">Pending</option>
                  <option value="Responded">Responded</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-2xl rounded-2xl bg-white border border-[#D5CEC0] p-6 sm:p-7 space-y-4 my-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-xl text-[#202020]">
                {editingId ? 'Edit Vehicle Listing' : 'Add New Vehicle'}
              </h2>
              <button type="button" onClick={() => setShowForm(false)} className="p-1.5 rounded-lg hover:bg-[#E6E0D5] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-warm px-3 py-2.5 text-sm">
                {CAR_BRANDS.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
              </select>
              <input required placeholder="Model *" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="input-warm px-3 py-2.5 text-sm" />
              <input required type="number" placeholder="Year *" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="input-warm px-3 py-2.5 text-sm" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required type="number" placeholder="Price (PKR) *" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-warm px-3 py-2.5 text-sm" />
              <input type="number" placeholder="Mileage (km)" value={form.mileage} onChange={(e) => setForm({ ...form, mileage: e.target.value })} className="input-warm px-3 py-2.5 text-sm" />
              <input placeholder="Engine (e.g. 1800 cc)" value={form.engine_capacity} onChange={(e) => setForm({ ...form, engine_capacity: e.target.value })} className="input-warm px-3 py-2.5 text-sm" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <select value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} className="input-warm px-3 py-2.5 text-sm">
                {TRANSMISSIONS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={form.fuel_type} onChange={(e) => setForm({ ...form, fuel_type: e.target.value })} className="input-warm px-3 py-2.5 text-sm">
                {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
              <select value={form.body_type} onChange={(e) => setForm({ ...form, body_type: e.target.value })} className="input-warm px-3 py-2.5 text-sm">
                {BODY_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={form.registration_city} onChange={(e) => setForm({ ...form, registration_city: e.target.value })} className="input-warm px-3 py-2.5 text-sm">
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <textarea rows={3} placeholder="Description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-warm px-3.5 py-2.5 text-sm" />

            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D5CEC0] bg-[#F4F1EC] p-4 text-xs font-semibold text-[#5E5950] cursor-pointer hover:border-[#202020]">
              <ImagePlus className="w-4 h-4 text-[#202020]" />
              {imageFiles.length > 0 ? `${imageFiles.length} image(s) selected` : 'Upload Vehicle Images (JPG/PNG)'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setImageFiles(Array.from(e.target.files || []).slice(0, 6))} />
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit" variant="accent" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update Listing' : 'Submit Listing'}
              </Button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Listing"
        message={`Are you sure you want to remove "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
