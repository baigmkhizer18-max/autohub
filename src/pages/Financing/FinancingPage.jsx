import { useState } from 'react';

export default function FinancingPage() {
  const [price, setPrice] = useState(5000000);
  const [downPct, setDownPct] = useState(25);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(14);

  const down = Math.round((price * downPct) / 100);
  const principal = Math.max(0, price - down);
  const r = rate / 100 / 12;
  const emi = r > 0 ? Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)) : Math.round(principal / months);
  const totalPayable = down + emi * months;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-2">
        Auto Financing & EMI Calculator
      </h1>
      <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-8">
        Estimate your monthly installment plan instantly.
      </p>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-6">
        <div>
          <label className="text-sm font-semibold flex justify-between mb-2">
            <span>Vehicle Price</span>
            <span>PKR {price.toLocaleString()}</span>
          </label>
          <input type="range" min="1500000" max="25000000" step="100000" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="text-sm font-semibold flex justify-between mb-2">
            <span>Down Payment ({downPct}%)</span>
            <span>PKR {down.toLocaleString()}</span>
          </label>
          <input type="range" min="10" max="70" value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="text-sm font-semibold flex justify-between mb-2">
            <span>Loan Duration</span>
            <span>{months} Months</span>
          </label>
          <input type="range" min="12" max="60" step="12" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="text-sm font-semibold flex justify-between mb-2">
            <span>Annual Interest Rate</span>
            <span>{rate}%</span>
          </label>
          <input type="range" min="6" max="24" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="p-5 rounded-xl bg-[#0B2545] text-white">
            <div className="text-xs text-[#D9E2EC]">Monthly Installment</div>
            <div className="font-heading font-extrabold text-2xl mt-1">PKR {emi.toLocaleString()}</div>
          </div>
          <div className="p-5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10">
            <div className="text-xs text-[#486581] dark:text-[#9FB3C8]">Total Payable</div>
            <div className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white mt-1">
              PKR {totalPayable.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
