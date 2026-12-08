import { products } from '@/data/products'
import type { Product } from '@/types/product'

function copyProduct(product: Product): Product {
  return { ...product }
}

/** Salinan katalog supaya penyaringan tidak mengubah data sumber. */
export function listProducts(): Product[] {
  return products.map(copyProduct)
}

export function getProductById(id: number): Product | undefined {
  const product = products.find((item) => item.id === id)
  return product ? copyProduct(product) : undefined
}
