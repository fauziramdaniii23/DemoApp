import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getProductById } from '@/services/productCatalog'
import type { CartLine, CartViewLine } from '@/types/cart'
import type { Product } from '@/types/product'
import { normalizeQuantity, quantityAfterStep } from '@/utils/quantity'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartLine[]>([])

  const lines = computed<CartViewLine[]>(() =>
    items.value.flatMap((line) => {
      const product = getProductById(line.productId)
      if (!product) return []
      return [
        {
          productId: line.productId,
          quantity: line.quantity,
          product,
          lineTotal: product.price * line.quantity,
        },
      ]
    }),
  )

  const totalQuantity = computed(() =>
    lines.value.reduce((sum, line) => sum + line.quantity, 0),
  )

  const totalPrice = computed(() =>
    lines.value.reduce((sum, line) => sum + line.lineTotal, 0),
  )

  function writeQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      items.value = items.value.filter((line) => line.productId !== productId)
      return
    }

    const exists = items.value.some((line) => line.productId === productId)
    items.value = exists
      ? items.value.map((line) => (line.productId === productId ? { productId, quantity } : line))
      : [...items.value, { productId, quantity }]
  }

  function addProduct(product: Product) {
    const current = items.value.find((line) => line.productId === product.id)?.quantity ?? 0
    const next = quantityAfterStep(current, 1, product.quantityStep, product.stock)

    if (next === null || next === current) {
      return { status: 'unchanged' as const, reason: 'stock' as const }
    }

    writeQuantity(product.id, next)
    return { status: 'added' as const, quantity: next }
  }

  function stepQuantity(productId: number, direction: 1 | -1) {
    const product = getProductById(productId)
    if (!product) return { status: 'unchanged' as const, reason: 'missing' as const }

    const current = items.value.find((line) => line.productId === productId)?.quantity ?? 0
    const next = quantityAfterStep(current, direction, product.quantityStep, product.stock)
    if (next === null || next === current) {
      return { status: 'unchanged' as const, reason: 'stock' as const }
    }

    writeQuantity(productId, next)
    return next <= 0
      ? ({ status: 'removed' as const } as const)
      : ({ status: 'updated' as const, quantity: next } as const)
  }

  function setQuantity(productId: number, raw: unknown) {
    const product = getProductById(productId)
    if (!product) return { status: 'unchanged' as const, reason: 'missing' as const }

    const next = normalizeQuantity(raw, product.quantityStep, product.stock)
    if (next === null) return { status: 'unchanged' as const, reason: 'invalid' as const }

    const current = items.value.find((line) => line.productId === productId)?.quantity ?? 0
    if (next === current) return { status: 'unchanged' as const, reason: 'same' as const }

    writeQuantity(productId, next)
    return next <= 0
      ? ({ status: 'removed' as const } as const)
      : ({ status: 'updated' as const, quantity: next } as const)
  }

  function removeItem(productId: number) {
    items.value = items.value.filter((line) => line.productId !== productId)
  }

  function clear() {
    items.value = []
  }

  function quantityOf(productId: number) {
    return items.value.find((line) => line.productId === productId)?.quantity ?? 0
  }

  return {
    items,
    lines,
    totalQuantity,
    totalPrice,
    addProduct,
    stepQuantity,
    setQuantity,
    removeItem,
    clear,
    quantityOf,
  }
})
