import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { fetchApprovedReviews } from '../../services/inquiryService';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchApprovedReviews().then((data) => setReviews(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Customer Reviews</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-5 rounded-2xl bg-white border border-[#D5CEC0] space-y-2">
            <div className="flex gap-1 text-[#202020]">
              {Array.from({ length: Number(rev.rating) || 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <h2 className="font-heading font-bold text-base text-[#202020]">{rev.review_title}</h2>
            <p className="text-sm text-[#5E5950]">{rev.review_text}</p>
            <div className="text-xs font-semibold text-[#202020]">— {rev.customer_name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
