const DEFAULT_STEP = 1

export function resolveStep(step: number): number {
  if (!Number.isFinite(step) || step <= 0) return DEFAULT_STEP
  return step
}

/** Stok tertinggi yang masih kelipatan langkah. */
export function maxAlignedQuantity(stock: number, step: number): number {
  const safeStep = resolveStep(step)
  if (!Number.isFinite(stock) || stock <= 0) return 0
  return Math.floor(stock / safeStep) * safeStep
}

/**
 * Menormalkan input kuantitas.
 * `null` = input tidak valid (nilai lama dipertahankan).
 * `0` = hapus dari keranjang.
 */
export function normalizeQuantity(raw: unknown, step: number, stock: number): number | null {
  if (raw === null || raw === undefined || raw === '') return null

  const value = typeof raw === 'number' ? raw : Number(raw)
  if (!Number.isFinite(value)) return null
  if (value <= 0) return 0

  const safeStep = resolveStep(step)
  const snapped = Math.round(value / safeStep) * safeStep
  if (!Number.isFinite(snapped) || snapped <= 0) return 0

  return Math.min(snapped, maxAlignedQuantity(stock, safeStep))
}

/** Satu langkah naik atau turun, lalu dinormalkan ke kelipatan dan stok. */
export function quantityAfterStep(
  current: number,
  direction: 1 | -1,
  step: number,
  stock: number,
): number | null {
  const safeStep = resolveStep(step)
  const base = Number.isFinite(current) ? current : 0
  return normalizeQuantity(base + direction * safeStep, safeStep, stock)
}
