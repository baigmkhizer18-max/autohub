import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, ImagePlus, X } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import Button from '../../components/common/Button';
import { useToast } from '../../contexts/ToastContext';
import { submitSellerCar } from '../../services/inquiryService';
import {
  CAR_BRANDS,
  CITIES,
  FUEL_TYPES,
  TRANSMISSIONS,
} from '../../config/constants';

const schema = z.object({
  seller_name: z.string().min(2, 'Seller name is required'),
  phone: z.string().min(7, 'Valid phone number is required'),
  email: z.string().email('Valid email address is required'),
  brand: z.string().min(1, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce.number().min(1985, 'Enter a valid year').max(2027),
  expected_price: z.coerce.number().min(100000, 'Enter expected price in PKR'),
  mileage: z.coerce.number().min(0, 'Enter mileage in km'),
  engine_capacity: z.string().min(2, 'Engine capacity is required (e.g. 1800 cc)'),
  exterior_color: z.string().min(2, 'Exterior color is required'),
  fuel_type: z.string().min(1),
  transmission: z.string().min(1),
  city: z.string().min(1),
  registration_details: z.string().min(2, 'Registration details are required'),
  description: z.string().min(10, 'Please describe your vehicle condition (at least 10 chars)'),
});

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function SellYourCarPage() {
  const toast = useToast();
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      year: 2022,
      fuel_type: 'Petrol',
      transmission: 'Automatic',
      city: 'Lahore',
    },
  });

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const valid = [];
    selected.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not a valid image file.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} exceeds the 5MB limit.`);
        return;
      }
      valid.push(file);
    });

    const merged = [...files, ...valid].slice(0, 8);
    setFiles(merged);
    setPreviews(merged.map((f) => URL.createObjectURL(f)));
  };

  const removeFile = (index) => {
    const nextFiles = files.filter((_, i) => i !== index);
    setFiles(nextFiles);
    setPreviews(nextFiles.map((f) => URL.createObjectURL(f)));
  };

  const onSubmit = async (values) => {
    try {
      await submitSellerCar(values, files);
      toast.success('Vehicle submitted! Sent for admin review.');
      setSubmitted(true);
      setFiles([]);
      setPreviews([]);
      reset();
    } catch (err) {
      toast.error(err?.message || 'Could not submit vehicle.');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="Sell Your Car — Auto Hub"
        description="Submit your vehicle details and photos for review and listing on Auto Hub."
      />

      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
          List Your Vehicle
        </span>
        <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold text-[#202020]">
          Sell Your Car
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#5E5950]">
          Complete the form below. Submissions are reviewed by an administrator before going live.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-[#D5CEC0] bg-white p-10 text-center space-y-4">
          <span className="w-14 h-14 mx-auto rounded-full bg-[#E6E0D5] text-[#202020] flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#202020]">
            Listing Submitted for Review!
          </h2>
          <p className="text-sm text-[#5E5950] max-w-md mx-auto">
            Thank you for submitting your vehicle. Our team will verify the details and approve your listing shortly.
          </p>
          <Button variant="accent" onClick={() => setSubmitted(false)}>
            Submit Another Vehicle
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-[#D5CEC0] bg-white p-6 sm:p-8 space-y-6 shadow-sm"
        >
          <h2 className="font-heading text-lg font-bold text-[#202020] border-b border-[#D5CEC0] pb-3">
            Seller Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Seller Name *</label>
              <input {...register('seller_name')} placeholder="Full Name" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.seller_name && <p className="mt-1 text-xs text-red-600">{errors.seller_name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Phone *</label>
              <input {...register('phone')} placeholder="+92 300 0000000" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Email *</label>
              <input type="email" {...register('email')} placeholder="you@example.com" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <h2 className="font-heading text-lg font-bold text-[#202020] border-b border-[#D5CEC0] pb-3 pt-2">
            Vehicle Specifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Brand *</label>
              <select {...register('brand')} className="input-warm px-3.5 py-2.5 text-sm">
                <option value="">Select brand</option>
                {CAR_BRANDS.map((b) => (
                  <option key={b.name} value={b.name}>{b.name}</option>
                ))}
              </select>
              {errors.brand && <p className="mt-1 text-xs text-red-600">{errors.brand.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Model *</label>
              <input {...register('model')} placeholder="e.g. Corolla Altis" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.model && <p className="mt-1 text-xs text-red-600">{errors.model.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Model Year *</label>
              <input type="number" {...register('year')} className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.year && <p className="mt-1 text-xs text-red-600">{errors.year.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Expected Price (PKR) *</label>
              <input type="number" {...register('expected_price')} placeholder="5200000" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.expected_price && <p className="mt-1 text-xs text-red-600">{errors.expected_price.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Mileage (km) *</label>
              <input type="number" {...register('mileage')} placeholder="35000" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.mileage && <p className="mt-1 text-xs text-red-600">{errors.mileage.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Engine Capacity *</label>
              <input {...register('engine_capacity')} placeholder="e.g. 1800 cc" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.engine_capacity && <p className="mt-1 text-xs text-red-600">{errors.engine_capacity.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Transmission</label>
              <select {...register('transmission')} className="input-warm px-3.5 py-2.5 text-sm">
                {TRANSMISSIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Fuel Type</label>
              <select {...register('fuel_type')} className="input-warm px-3.5 py-2.5 text-sm">
                {FUEL_TYPES.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Exterior Color *</label>
              <input {...register('exterior_color')} placeholder="e.g. Super White" className="input-warm px-3.5 py-2.5 text-sm" />
              {errors.exterior_color && <p className="mt-1 text-xs text-red-600">{errors.exterior_color.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Registration City *</label>
              <select {...register('city')} className="input-warm px-3.5 py-2.5 text-sm">
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">Registration Details *</label>
            <input
              {...register('registration_details')}
              placeholder="e.g. Lahore Registered 2022, Original File & Smart Card"
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            {errors.registration_details && (
              <p className="mt-1 text-xs text-red-600">{errors.registration_details.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">Vehicle Description *</label>
            <textarea
              rows={4}
              {...register('description')}
              placeholder="Describe service history, paint condition, tires, and installed accessories..."
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-2">
              Vehicle Photos (up to 8 images, max 5MB each)
            </label>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5CEC0] bg-[#F4F1EC] p-7 cursor-pointer hover:border-[#202020] transition-colors">
              <ImagePlus className="h-8 w-8 text-[#202020] mb-2" />
              <span className="text-sm font-semibold text-[#202020]">
                Click to upload exterior &amp; interior photos
              </span>
              <span className="text-xs text-[#5E5950] mt-1">JPG, PNG, or WEBP</span>
              <input type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
            </label>

            {previews.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {previews.map((src, idx) => (
                  <div
                    key={src + idx}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#D5CEC0]"
                  >
                    <img src={src} alt={`Preview ${idx + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      aria-label="Remove image"
                      className="absolute top-1.5 right-1.5 rounded-full bg-[#202020]/85 p-1 text-white hover:bg-red-600 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button type="submit" variant="accent" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting Listing...' : 'Submit Vehicle for Approval'}
          </Button>
        </form>
      )}
    </div>
  );
}
