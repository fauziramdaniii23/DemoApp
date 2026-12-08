<script setup lang="ts">
import Button from 'primevue/button'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import { computed } from 'vue'
import { useToast } from 'primevue/usetoast'
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/types/product'
import { formatCurrency } from '@/utils/currency'
import { maxAlignedQuantity } from '@/utils/quantity'

const props = defineProps<{
  product: Product
}>()

const cart = useCartStore()
const toast = useToast()

const initials = computed(() =>
  props.product.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join(''),
)

const inCart = computed(() => cart.quantityOf(props.product.id))
const purchasable = computed(() =>
  maxAlignedQuantity(props.product.stock, props.product.quantityStep),
)
const atStockLimit = computed(() => inCart.value >= purchasable.value)

function addToCart() {
  const result = cart.addProduct(props.product)

  if (result.status === 'added') {
    toast.add({
      severity: 'success',
      summary: 'Masuk keranjang',
      detail: `${props.product.name} · jumlah ${result.quantity}`,
      life: 2600,
    })
    return
  }

  toast.add({
    severity: 'warn',
    summary: 'Stok tidak cukup',
    detail: `${props.product.name} sudah mencapai batas stok.`,
    life: 2600,
  })
}
</script>

<template>
  <Card class="product-card">
    <template #header>
      <div class="visual" :style="{ background: product.accent }" aria-hidden="true">
        <span>{{ initials }}</span>
      </div>
    </template>
    <template #title>{{ product.name }}</template>
    <template #subtitle>
      <Tag :value="product.category" severity="secondary" />
    </template>
    <template #content>
      <p class="summary">{{ product.summary }}</p>
      <p class="price">{{ formatCurrency(product.price) }}</p>
      <p class="meta">
        Stok {{ product.stock }}
        <template v-if="product.quantityStep > 1"> · kelipatan {{ product.quantityStep }}</template>
        <template v-if="inCart > 0"> · di keranjang {{ inCart }}</template>
      </p>
    </template>
    <template #footer>
      <Button
        class="add-button"
        icon="pi pi-plus"
        :label="atStockLimit ? 'Stok habis' : 'Tambah ke keranjang'"
        :disabled="atStockLimit"
        @click="addToCart"
      />
    </template>
  </Card>
</template>

<style scoped>
.visual {
  display: grid;
  place-items: center;
  height: 9.5rem;
  color: #fff;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.summary {
  margin: 0;
  min-height: 3.6rem;
  color: var(--p-text-muted-color, #475569);
  font-size: 0.92rem;
}

.price {
  margin: 0.85rem 0 0.25rem;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--p-text-color, #0f172a);
}

.meta {
  margin: 0;
  font-size: 0.82rem;
  color: var(--p-text-muted-color, #64748b);
}

.add-button {
  width: 100%;
}
</style>
