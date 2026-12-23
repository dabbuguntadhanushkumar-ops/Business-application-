export function formatInrExact(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export function formatInrCompact(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr.toFixed(cr % 1 === 0 ? 2 : 2)} Cr`;
  }
  if (amount >= 100000) {
    const l = amount / 100000;
    return `₹${l.toFixed(l >= 10 ? 1 : 2)} L`;
  }
  return formatInrExact(amount);
}

export function formatTimestampIST(date = new Date()): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const day = String(date.getDate()).padStart(2, '0');
  const mon = months[date.getMonth()];
  const yr = date.getFullYear();
  const hrs = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${mon} ${yr} ${hrs}:${mins} IST`;
}

export function computeEmi(principal: number, annualRatePct: number, years: number): {
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
} {
  const r = annualRatePct / 12 / 100;
  const n = years * 12;
  if (principal <= 0 || n <= 0) {
    return { monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
  }
  if (r === 0) {
    const emi = Math.round(principal / n);
    return { monthlyEmi: emi, totalInterest: 0, totalPayable: principal };
  }
  const factor = Math.pow(1 + r, n);
  const monthlyEmi = Math.round((principal * r * factor) / (factor - 1));
  const totalPayable = monthlyEmi * n;
  const totalInterest = Math.max(0, totalPayable - principal);
  return { monthlyEmi, totalInterest, totalPayable };
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
