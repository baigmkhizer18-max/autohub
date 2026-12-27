import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { calculateEMI, formatPKR } from '../../utils/formatters';

export default function FinancingPage() {
  const [price, setPrice] = useState(6000000);
  const [downPayment, setDownPayment] = useState(1500000);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(14);

  const clampedDown = Math.min(price, Math.max(0, downPayment));
  const result = calculateEMI({ price, downPayment: clampedDown, annualRate: rate, months });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-8 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
          Financial Planning
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
          EMI / Installment Calculator
        </h1>
        <p className="text-sm sm:text-base text-[#5E5950] mt-2">
          Enter your vehicle price, down payment, tenure, and interest rate to calculate an instant monthly installment estimate.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-[#202020]">Vehicle Price (PKR)</label>
              <input
                type="number"
                min="500000"
                step="50000"
                value={price}
                onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))}
                className="input-warm w-40 px-3 py-1.5 text-sm text-right font-semibold"
              />
            </div>
            <input
              type="range"
              min="1000000"
              max="20000000"
              step="100000"
              value={Math.min(20000000, Math.max(1000000, price))}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-[#202020]">Down Payment (PKR)</label>
              <input
                type="number"
                min="0"
                max={price}
                step="50000"
                value={clampedDown}
                onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value) || 0))}
                className="input-warm w-40 px-3 py-1.5 text-sm text-right font-semibold"
              />
            </div>
            <input
              type="range"
              min="0"
              max={price}
              step="50000"
              value={clampedDown}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-[#5E5950] mt-1">
              {price > 0 ? Math.round((clampedDown / price) * 100) : 0}% of vehicle price
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-[#202020]">Loan Duration</label>
              <span className="text-sm font-bold text-[#202020]">{months} Months ({(months / 12).toFixed(1)} Years)</span>
            </div>
            <input
              type="range"
              min="12"
              max="84"
              step="6"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-[#202020]">Annual Interest Rate (%)</label>
              <input
                type="number"
                min="0"
                max="35"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
                className="input-warm w-24 px-3 py-1.5 text-sm text-right font-semibold"
              />
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="0.5"
              value={Math.min(30, rate)}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-7 rounded-2xl bg-[#202020] text-white space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E6E0D5]">
              <Calculator className="w-4 h-4 text-[#202020]" /> Estimated Breakdown
            </div>

            <div>
              <div className="text-xs text-[#E6E0D5]/75">Estimated Monthly Installment</div>
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-1">
                {formatPKR(result.monthlyInstallment)}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#E6E0D5]/75">Remaining Financed Amount</span>
                <span className="font-semibold text-white">{formatPKR(result.loanAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E6E0D5]/75">Down Payment</span>
                <span className="font-semibold text-white">{formatPKR(result.downPayment)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E6E0D5]/75">Estimated Total Interest</span>
                <span className="font-semibold text-white">{formatPKR(result.totalInterest)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3">
                <span className="text-[#E6E0D5]">Total Payable Amount</span>
                <span className="font-heading font-bold text-[#E6E0D5]">{formatPKR(result.totalPayment)}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#E6E0D5]/50 border border-[#D5CEC0] flex items-start gap-2.5 text-xs text-[#5E5950]">
            <Info className="w-4 h-4 text-[#202020] shrink-0 mt-0.5" />
            <span>
              <strong>Estimate Notice:</strong> These figures are illustrative estimates only. Actual bank financing rates, processing fees, insurance, and taxes may vary.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
