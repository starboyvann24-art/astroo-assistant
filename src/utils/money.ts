export function formatMoney(amount: number | string | bigint, currency = 'IDR'): string {
  const value = typeof amount === 'string' ? Number(amount) : Number(amount);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}