import { useEffect, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { deleteSubmission, fetchSubmissions, updateSubmissionStatus } from '../../services/inquiryService';
import { createCar } from '../../services/carService';
import { useToast } from '../../contexts/ToastContext';
import { formatPKR } from '../../utils/formatters';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function AdminSubmissions() {
  const { addToast } = useToast();
  const [submissions, setSubmissions] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    fetchSubmissions().then((data) => setSubmissions(Array.isArray(data) ? data : []));
  }, []);

  const handleApprove = async (sub) => {
    try {
      await createCar(
        {
          brand: sub.brand,
          model: sub.model,
          year: sub.year,
          price: sub.expected_price,
          mileage: sub.mileage,
          engine_capacity: sub.engine_capacity || '1500 cc',
          transmission: sub.transmission || 'Automatic',
          fuel_type: sub.fuel_type || 'Petrol',
          exterior_color: sub.exterior_color || 'White',
          registration_city: sub.city || 'Lahore',
          description: sub.description || '',
          seller_name: sub.seller_name,
          seller_phone: sub.phone,
          seller_email: sub.email,
          status: 'Available',
        },
        sub.images || []
      );
      const next = await updateSubmissionStatus(sub.id, 'Approved');
      setSubmissions(next);
      addToast('Submission approved and published to inventory!', 'success');
    } catch (err) {
      addToast(err?.message || 'Could not approve submission.', 'error');
    }
  };

  const handleReject = async (sub) => {
    const next = await updateSubmissionStatus(sub.id, 'Rejected');
    setSubmissions(next);
    addToast('Submission rejected.', 'info');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const next = await deleteSubmission(deleteTarget.id);
    setSubmissions(next);
    setDeleteTarget(null);
    addToast('Submission deleted.', 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Sell Car Submissions</h1>
        <p className="text-xs text-[#5E5950]">Approve seller submissions to publish them live to the showroom.</p>
      </div>

      {submissions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-[#D5CEC0] text-sm text-[#5E5950]">
          No seller submissions yet.
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((sub) => (
            <div key={sub.id} className="p-5 rounded-2xl bg-white border border-[#D5CEC0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <img
                  src={sub.images?.[0] || '/cars/toyota-corolla-altis-grande.jpg'}
                  alt={sub.model}
                  className="w-24 h-20 rounded-xl object-cover border border-[#D5CEC0] shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-heading font-bold text-base text-[#202020]">
                      {sub.brand} {sub.model} {sub.year}
                    </h2>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E6E0D5] border border-[#D5CEC0] text-[#202020]">
                      {sub.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#5E5950]">
                    {formatPKR(sub.expected_price)} • {Number(sub.mileage || 0).toLocaleString()} km • {sub.city}
                  </div>
                  <div className="text-xs text-[#5E5950]">
                    Seller: <span className="font-semibold text-[#202020]">{sub.seller_name}</span> ({sub.phone})
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {sub.status === 'Pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleApprove(sub)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#202020] text-white text-xs font-semibold hover:bg-[#383632] cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(sub)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D5CEC0] text-[#202020] text-xs font-semibold hover:bg-[#E6E0D5] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteTarget(sub)}
                  aria-label="Delete submission"
                  className="p-2 rounded-xl border border-[#D5CEC0] text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Submission"
        message={`Remove submission for ${deleteTarget?.brand} ${deleteTarget?.model}?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
