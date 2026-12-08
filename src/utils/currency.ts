const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function formatCurrency(value: number): string {
  const amount = Number.isFinite(value) ? value : 0
  return rupiah.format(amount)
}
