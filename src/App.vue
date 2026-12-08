<script setup lang="ts">
import ConfirmDialog from 'primevue/confirmdialog'
import Toast from 'primevue/toast'
import { ref } from 'vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'
import ProductCatalog from '@/components/catalog/ProductCatalog.vue'
import CheckoutDialog from '@/components/checkout/CheckoutDialog.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

const cartVisible = ref(false)
const checkoutVisible = ref(false)

function openCheckout() {
  checkoutVisible.value = true
}

function finishCheckout() {
  cartVisible.value = false
}
</script>

<template>
  <Toast position="top-right" />
  <ConfirmDialog />
  <div class="app-shell">
    <AppHeader @open-cart="cartVisible = true" />
    <main class="app-main">
      <ProductCatalog />
    </main>
  </div>
  <CartDrawer v-model:visible="cartVisible" @checkout="openCheckout" />
  <CheckoutDialog v-model:visible="checkoutVisible" @completed="finishCheckout" />
</template>
