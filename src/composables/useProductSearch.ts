import { computed, ref } from 'vue'
import type { Product } from '@/types/product'

/**
 * Menyaring katalog tanpa mengubah array sumber.
 * Kata kunci kosong atau hanya spasi menampilkan semua produk pada kategori aktif.
 */
export function useProductSearch(source: readonly Product[]) {
  const query = ref('')
  const category = ref<string | null>(null)

  const categories = computed(() =>
    [...new Set(source.map((product) => product.category))].sort((left, right) =>
      left.localeCompare(right, 'id'),
    ),
  )

  const filteredProducts = computed(() => {
    const keyword = query.value.trim().toLocaleLowerCase('id')
    const selectedCategory = category.value

    return source.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      if (!matchesCategory) return false
      if (!keyword) return true

      const haystack = `${product.name} ${product.category}`.toLocaleLowerCase('id')
      return haystack.includes(keyword)
    })
  })

  return {
    query,
    category,
    categories,
    filteredProducts,
  }
}
