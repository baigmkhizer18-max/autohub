export function formatPKR(amount) {
  const num = Number(amount) || 0;
  return `PKR ${new Intl.NumberFormat('en-PK').format(Math.round(num))}`;
}

export function formatPKRCompact(amount) {
  const num = Number(amount) || 0;
  if (num >= 10000000) {
    return `PKR ${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    return `PKR ${(num / 100000).toFixed(2)} Lac`;
  }
  return formatPKR(num);
}

export function formatMileage(km) {
  const num = Number(km) || 0;
  return `${new Intl.NumberFormat('en-PK').format(num)} km`;
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function buildWhatsAppUrl(phoneNumber, message) {
  const cleaned = String(phoneNumber || '').replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

export function calculateEMI({ price, downPayment, annualRate, months }) {
  const p = Math.max(0, Number(price) || 0);
  const dp = Math.min(p, Math.max(0, Number(downPayment) || 0));
  const principal = Math.max(0, p - dp);
  const n = Math.max(1, Math.round(Number(months) || 12));
  const r = Math.max(0, Number(annualRate) || 0) / 12 / 100;

  if (principal === 0) {
    return {
      loanAmount: 0,
      downPayment: dp,
      monthlyInstallment: 0,
      totalInterest: 0,
      totalPayment: dp,
    };
  }

  let monthlyInstallment = 0;
  if (r === 0) {
    monthlyInstallment = principal / n;
  } else {
    const factor = Math.pow(1 + r, n);
    monthlyInstallment = (principal * r * factor) / (factor - 1);
  }

  const totalLoanPayment = monthlyInstallment * n;
  const totalInterest = Math.max(0, totalLoanPayment - principal);
  const totalPayment = dp + totalLoanPayment;

  return {
    loanAmount: Math.round(principal),
    downPayment: Math.round(dp),
    monthlyInstallment: Math.round(monthlyInstallment),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };
}
