import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import Button from '../../components/common/Button';
import CarCard from '../../components/cars/CarCard';
import BlurText from '../../components/animations/BlurText';
import { fetchCars } from '../../services/carService';
import { BODY_TYPES, CAR_BRANDS, FUEL_TYPES } from '../../config/constants';

const BUDGET_OPTIONS = [
  { label: 'Under PKR 60 Lac', min: 0, max: 6000000 },
  { label: 'PKR 60 Lac – 1.5 Crore', min: 6000000, max: 15000000 },
  { label: 'PKR 1.5 Crore – 3.5 Crore', min: 15000000, max: 35000000 },
  { label: 'Above PKR 3.5 Crore (Luxury & Exotic)', min: 35000000, max: 500000000 },
  { label: 'Any Budget', min: 0, max: 500000000 },
];

export default function CarQuizPage() {
  const [cars, setCars] = useState([]);
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    budgetIdx: 4,
    brand: '',
    bodyType: '',
    fuelType: '',
  });
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    fetchCars({ includeSold: false }).then((res) => setCars(res.data || []));
  }, []);

  const recommendations = useMemo(() => {
    const budget = BUDGET_OPTIONS[answers.budgetIdx] || BUDGET_OPTIONS[4];
    const scored = cars.map((car) => {
      let score = 0;
      if (car.price >= budget.min && car.price <= budget.max) score += 4;
      if (!answers.brand || car.brand === answers.brand) score += 3;
      if (!answers.bodyType || car.body_type === answers.bodyType) score += 3;
      if (!answers.fuelType || car.fuel_type === answers.fuelType) score += 2;
      return { car, score };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((item) => item.car);
  }, [cars, answers]);

  const resetQuiz = () => {
    setStep(1);
    setCompleted(false);
    setAnswers({ budgetIdx: 4, brand: '', bodyType: '', fuelType: '' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead title="Find Your Perfect Car Quiz" description="Answer 4 quick questions to get personalized vehicle recommendations from AUTOHUB." />

      <div className="max-w-2xl mb-10">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0B2545] dark:text-[#D9E2EC]">
          <Sparkles className="h-3.5 w-3.5" />
          AUTOHUB Smart Advisor
        </p>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#172B40] dark:text-white">
          <BlurText text="Find Your Perfect Car" />
        </h1>
        <p className="mt-2 text-sm text-[#718096] dark:text-[#D9E2EC]/75">
          Answer four quick questions and we will match you with the closest vehicles from our inventory.
        </p>
      </div>

      {!completed ? (
        <div className="rounded-2xl border border-[#DCE4EC] dark:border-[#1E3A5F] bg-white dark:bg-[#10243A] p-6 sm:p-8 space-y-6">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs font-semibold text-[#718096] dark:text-[#D9E2EC]/70">
            <span>Step {step} of 4</span>
            <span>{Math.round((step / 4) * 100)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#DCE4EC] dark:bg-[#07111F] overflow-hidden">
            <div
              className="h-full bg-[#0B2545] dark:bg-[#D9E2EC] transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">1. What is your target budget?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BUDGET_OPTIONS.map((b, idx) => (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() => setAnswers({ ...answers, budgetIdx: idx })}
                    className={`rounded-xl border p-4 text-left font-heading text-sm font-semibold transition-all cursor-pointer ${
                      answers.budgetIdx === idx
                        ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                        : 'border-[#DCE4EC] dark:border-[#1E3A5F] hover:border-[#0B2545]'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">2. Do you have a preferred brand?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, brand: '' })}
                  className={`rounded-xl border p-3 text-sm font-heading font-semibold cursor-pointer ${
                    answers.brand === ''
                      ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                      : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                  }`}
                >
                  Any Brand
                </button>
                {CAR_BRANDS.map((b) => (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => setAnswers({ ...answers, brand: b.name })}
                    className={`rounded-xl border p-3 text-sm font-heading font-semibold cursor-pointer ${
                      answers.brand === b.name
                        ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                        : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">3. Which vehicle category suits your lifestyle?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, bodyType: '' })}
                  className={`rounded-xl border p-3.5 text-sm font-heading font-semibold cursor-pointer ${
                    answers.bodyType === ''
                      ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                      : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                  }`}
                >
                  Any Category
                </button>
                {BODY_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAnswers({ ...answers, bodyType: t })}
                    className={`rounded-xl border p-3.5 text-sm font-heading font-semibold cursor-pointer ${
                      answers.bodyType === t
                        ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                        : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold">4. What is your fuel preference?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, fuelType: '' })}
                  className={`rounded-xl border p-3.5 text-sm font-heading font-semibold cursor-pointer ${
                    answers.fuelType === ''
                      ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                      : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                  }`}
                >
                  Any Fuel
                </button>
                {FUEL_TYPES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setAnswers({ ...answers, fuelType: f })}
                    className={`rounded-xl border p-3.5 text-sm font-heading font-semibold cursor-pointer ${
                      answers.fuelType === f
                        ? 'border-[#0B2545] bg-[#0B2545] text-white dark:border-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                        : 'border-[#DCE4EC] dark:border-[#1E3A5F]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-[#DCE4EC] dark:border-[#1E3A5F]">
            <Button
              variant="outline"
              disabled={step === 1}
              onClick={() => setStep((s) => s - 1)}
            >
              Back
            </Button>
            {step < 4 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next Step</Button>
            ) : (
              <Button onClick={() => setCompleted(true)}>
                <CheckCircle2 className="h-4 w-4" />
                See Recommended Cars
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE4EC] dark:border-[#1E3A5F] bg-white dark:bg-[#10243A] p-5">
            <div>
              <h2 className="font-heading text-xl font-bold">Top Recommended Matches</h2>
              <p className="text-xs text-[#718096] dark:text-[#D9E2EC]/75 mt-0.5">
                Budget: {BUDGET_OPTIONS[answers.budgetIdx]?.label} &bull; Brand: {answers.brand || 'Any'} &bull; Category: {answers.bodyType || 'Any'} &bull; Fuel: {answers.fuelType || 'Any'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={resetQuiz}>
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </Button>
              <Link to="/browse">
                <Button size="sm">Browse All</Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
