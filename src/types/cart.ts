import type { Product } from '@/types/product'

export interface CartLine {
  productId: number
  quantity: number
}

export interface CartViewLine extends CartLine {
  product: Product
  lineTotal: number
}
