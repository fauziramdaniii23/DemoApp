<script setup lang="ts">
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import { computed } from 'vue'
import ProductCard from '@/components/catalog/ProductCard.vue'
import { useProductSearch } from '@/composables/useProductSearch'
import { listProducts } from '@/services/productCatalog'

const catalog = listProducts()
const { query, category, categories, filteredProducts } = useProductSearch(catalog)

const categoryOptions = computed(() =>
  categories.value.map((name) => ({ label: name, value: name })),
)
</script>

<template>
  <section class="catalog" aria-label="Katalog produk">
    <div class="toolbar">
      <IconField class="search-field">
        <InputIcon class="pi pi-search" />
        <InputText
          v-model="query"
          type="search"
          placeholder="Cari nama atau kategori"
          aria-label="Cari produk"
        />
      </IconField>
      <Select
        v-model="category"
        :options="categoryOptions"
        option-label="label"
        option-value="value"
        placeholder="Semua kategori"
        show-clear
        aria-label="Filter kategori"
      />
    </div>

    <p class="result-count">{{ filteredProducts.length }} produk</p>

    <div v-if="filteredProducts.length > 0" class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
    <p v-else class="empty">Tidak ada produk yang cocok dengan pencarian.</p>
  </section>
</template>

<style scoped>
.toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(12rem, 16rem);
  gap: 0.75rem;
}

.search-field,
.search-field :deep(input) {
  width: 100%;
}

.result-count {
  margin: 0.85rem 0;
  font-size: 0.85rem;
  color: var(--p-text-muted-color, #64748b);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr));
  gap: 1rem;
}

.empty {
  margin: 2rem 0;
  padding: 1.5rem;
  text-align: center;
  border: 1px dashed var(--p-content-border-color, #cbd5e1);
  border-radius: 0.75rem;
  color: var(--p-text-muted-color, #64748b);
}

@media (max-width: 720px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
}
</style>
