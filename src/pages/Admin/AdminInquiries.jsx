import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteInquiry, fetchInquiries, updateInquiryStatus } from '../../services/inquiryService';
import { useToast } from '../../contexts/ToastContext';

export default function AdminInquiries() {
  const { addToast } = useToast();
  const [inquiries, setInquiries] = useState([]);

  useEffect(() => {
    fetchInquiries().then((data) => setInquiries(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Customer Inquiries</h1>
        <p className="text-xs text-[#5E5950]">Review and respond to buyer inquiries and contact messages.</p>
      </div>

      {inquiries.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-[#D5CEC0] text-sm text-[#5E5950]">
          No inquiries found.
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq.id} className="p-5 rounded-2xl bg-white border border-[#D5CEC0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-heading font-bold text-sm text-[#202020]">
                  {inq.customer_name} · <span className="text-[#5E5950] font-normal">{inq.phone}</span>
                </div>
                <div className="text-xs text-[#202020] font-semibold">
                  {inq.car_title || inq.inquiry_type} {inq.email ? `· ${inq.email}` : ''}
                </div>
                <p className="text-sm text-[#5E5950]">{inq.message}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={inq.status}
                  onChange={async (e) => {
                    const next = await updateInquiryStatus(inq.id, e.target.value);
                    setInquiries(next);
                    addToast('Status updated.', 'success');
                  }}
                  className="px-3 py-2 rounded-xl border border-[#D5CEC0] bg-[#F4F1EC] text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Responded">Responded</option>
                  <option value="Closed">Closed</option>
                </select>
                <button
                  type="button"
                  onClick={async () => {
                    const next = await deleteInquiry(inq.id);
                    setInquiries(next);
                    addToast('Inquiry removed.', 'success');
                  }}
                  aria-label="Delete inquiry"
                  className="p-2 rounded-xl border border-[#D5CEC0] text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
