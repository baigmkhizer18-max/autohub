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
  phone: z.string().min(7, 'Phone number is required'),
  email: z.string().email('Valid email is required'),
  brand: z.string().min(1, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce.number().min(1985).max(2027),
  expected_price: z.coerce.number().min(100000, 'Enter expected price in PKR'),
  mileage: z.coerce.number().min(0),
  fuel_type: z.string().min(1),
  transmission: z.string().min(1),
  city: z.string().min(1),
  registration_details: z.string().min(2, 'Registration city/details required'),
  description: z.string().min(10, 'Please describe your vehicle condition'),
});

export default function SellYourCarPage() {
  const toast = useToast();
  const [files, setFiles] = useState([]);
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
    setFiles((prev) => [...prev, ...selected].slice(0, 8));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (values) => {
    try {
      await submitSellerCar(values, files);
      toast.success('Vehicle submission received! Our team will review it shortly.');
      setSubmitted(true);
      setFiles([]);
      reset();
    } catch (err) {
      toast.error(err.message || 'Could not submit vehicle');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead title="Sell Your Car" description="Submit your vehicle details and photos for dealership inspection and valuation." />

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A5F] dark:text-blue-400">
          Direct Valuation &amp; Consignment
        </p>
        <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold text-[#171717] dark:text-white">
          Sell Your Car
        </h1>
        <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
          Submissions are reviewed by our inspection team before any listing goes live.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-8 text-center">
          <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto mb-3" />
          <h2 className="font-heading text-2xl font-bold">Submission Received!</h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
            Thank you for submitting your vehicle. An acquisitions specialist will contact you after reviewing your details and photographs.
          </p>
          <Button className="mt-6" onClick={() => setSubmitted(false)}>
            Submit Another Vehicle
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-8 space-y-6"
        >
          <h2 className="font-heading text-lg font-bold border-b border-neutral-100 dark:border-neutral-800 pb-3">
            Seller Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Seller Name *</label>
              <input
                {...register('seller_name')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.seller_name && <p className="mt-1 text-xs text-red-600">{errors.seller_name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Phone *</label>
              <input
                {...register('phone')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Email *</label>
              <input
                type="email"
                {...register('email')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <h2 className="font-heading text-lg font-bold border-b border-neutral-100 dark:border-neutral-800 pb-3 pt-2">
            Vehicle Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Brand *</label>
              <select
                {...register('brand')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              >
                <option value="">Select brand</option>
                {CAR_BRANDS.map((b) => (
                  <option key={b.name} value={b.name}>{b.name}</option>
                ))}
              </select>
              {errors.brand && <p className="mt-1 text-xs text-red-600">{errors.brand.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Model *</label>
              <input
                {...register('model')}
                placeholder="e.g. Corolla Altis"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.model && <p className="mt-1 text-xs text-red-600">{errors.model.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Year *</label>
              <input
                type="number"
                {...register('year')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.year && <p className="mt-1 text-xs text-red-600">{errors.year.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Expected Price (PKR) *</label>
              <input
                type="number"
                {...register('expected_price')}
                placeholder="5500000"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.expected_price && <p className="mt-1 text-xs text-red-600">{errors.expected_price.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Mileage (km) *</label>
              <input
                type="number"
                {...register('mileage')}
                placeholder="35000"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">City *</label>
              <select
                {...register('city')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Fuel Type</label>
              <select
                {...register('fuel_type')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              >
                {FUEL_TYPES.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Transmission</label>
              <select
                {...register('transmission')}
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              >
                {TRANSMISSIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Registration Details *</label>
              <input
                {...register('registration_details')}
                placeholder="e.g. Lahore Registered 2022"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
              />
              {errors.registration_details && (
                <p className="mt-1 text-xs text-red-600">{errors.registration_details.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Description *</label>
            <textarea
              rows={4}
              {...register('description')}
              placeholder="Describe service history, paint condition, tire life, and accessories..."
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
            />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-xs font-medium mb-2">Vehicle Photographs (up to 8)</label>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 dark:border-neutral-700 p-6 cursor-pointer hover:border-[#1E3A5F] transition-colors">
              <ImagePlus className="h-8 w-8 text-neutral-400 mb-2" />
              <span className="text-sm font-medium">Click to upload exterior &amp; interior photos</span>
              <span className="text-xs text-neutral-500 mt-1">PNG, JPG, WEBP</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {files.map((file, idx) => (
                  <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute top-1.5 right-1.5 rounded-full bg-black/70 p-1 text-white hover:bg-red-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Vehicle for Review'}
          </Button>
        </form>
      )}
    </div>
  );
}
