<script setup lang="ts">
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import CartLineItem from '@/components/cart/CartLineItem.vue'
import { useCartStore } from '@/stores/cart'
import { formatCurrency } from '@/utils/currency'

defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  checkout: []
}>()

const cart = useCartStore()
</script>

<template>
  <Drawer
    :visible="visible"
    position="right"
    header="Keranjang"
    :style="{ width: 'min(28rem, 100vw)' }"
    @update:visible="emit('update:visible', $event)"
  >
    <p v-if="cart.lines.length === 0" class="empty">Keranjang masih kosong.</p>
    <div v-else>
      <CartLineItem v-for="line in cart.lines" :key="line.productId" :line="line" />
    </div>

    <template #footer>
      <div class="summary">
        <div class="row">
          <span>Total kuantitas</span>
          <strong>{{ cart.totalQuantity }}</strong>
        </div>
        <div class="row total">
          <span>Total harga</span>
          <strong>{{ formatCurrency(cart.totalPrice) }}</strong>
        </div>
        <Button
          class="checkout"
          label="Checkout"
          icon="pi pi-check"
          :disabled="cart.lines.length === 0"
          @click="emit('checkout')"
        />
      </div>
    </template>
  </Drawer>
</template>

<style scoped>
.empty {
  margin: 2rem 0;
  text-align: center;
  color: var(--p-text-muted-color, #64748b);
}

.summary {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  width: 100%;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.total {
  font-size: 1.05rem;
}

.checkout {
  width: 100%;
  margin-top: 0.35rem;
}
</style>
