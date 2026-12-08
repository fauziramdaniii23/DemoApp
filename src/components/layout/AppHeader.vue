<script setup lang="ts">
import Button from 'primevue/button'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

const emit = defineEmits<{
  openCart: []
}>()
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <p class="brand-kicker">Katalog lokal</p>
      <h1>Toko Prima</h1>
    </div>
    <Button
      class="cart-trigger"
      icon="pi pi-shopping-cart"
      label="Keranjang"
      :badge="String(cart.totalQuantity)"
      badge-severity="danger"
      @click="emit('openCart')"
    />
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background: var(--p-content-background, #fff);
  border-bottom: 1px solid var(--p-content-border-color, #e5e7eb);
}

.brand-kicker {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--p-text-muted-color, #64748b);
}

h1 {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.2;
  color: var(--p-text-color, #0f172a);
}

.cart-trigger {
  flex: 0 0 auto;
}

@media (max-width: 640px) {
  .app-header {
    align-items: stretch;
    flex-wrap: wrap;
  }

  .cart-trigger {
    width: 100%;
  }
}
</style>
