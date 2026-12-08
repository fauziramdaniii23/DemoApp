export interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  /** Jumlah yang ditambah atau dikurangi tiap langkah. */
  quantityStep: number
  summary: string
  accent: string
}
