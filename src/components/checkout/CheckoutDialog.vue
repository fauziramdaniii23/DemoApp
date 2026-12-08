<script setup lang="ts">
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { useToast } from 'primevue/usetoast'
import { useCartStore } from '@/stores/cart'
import { formatCurrency } from '@/utils/currency'

defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  completed: []
}>()

const cart = useCartStore()
const toast = useToast()

function close() {
  emit('update:visible', false)
}

function confirmCheckout() {
  if (cart.totalQuantity <= 0) {
    toast.add({
      severity: 'warn',
      summary: 'Keranjang kosong',
      detail: 'Tambahkan produk sebelum checkout.',
      life: 2600,
    })
    close()
    return
  }

  const quantity = cart.totalQuantity
  const total = cart.totalPrice
  cart.clear()
  close()
  emit('completed')
  toast.add({
    severity: 'success',
    summary: 'Checkout berhasil',
    detail: `${quantity} item · ${formatCurrency(total)}. Terima kasih.`,
    life: 3200,
  })
}
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    header="Konfirmasi checkout"
    :style="{ width: 'min(36rem, 94vw)' }"
    :draggable="false"
    @update:visible="emit('update:visible', $event)"
  >
    <p v-if="cart.lines.length === 0" class="empty">Tidak ada item untuk dibayar.</p>
    <div v-else>
      <p class="lead">Periksa pesanan sebelum keranjang dikosongkan.</p>
      <ul class="lines">
        <li v-for="line in cart.lines" :key="line.productId">
          <span class="name">{{ line.product.name }}</span>
          <span class="qty">× {{ line.quantity }}</span>
          <span class="amount">{{ formatCurrency(line.lineTotal) }}</span>
        </li>
      </ul>
      <div class="totals">
        <div>
          <span>Total kuantitas</span>
          <strong>{{ cart.totalQuantity }}</strong>
        </div>
        <div>
          <span>Total harga</span>
          <strong>{{ formatCurrency(cart.totalPrice) }}</strong>
        </div>
      </div>
    </div>

    <template #footer>
      <Button label="Batal" severity="secondary" outlined @click="close" />
      <Button
        label="Bayar sekarang"
        icon="pi pi-check"
        :disabled="cart.lines.length === 0"
        @click="confirmCheckout"
      />
    </template>
  </Dialog>
</template>

<style scoped>
.lead,
.empty {
  margin: 0 0 1rem;
}

.lines {
  list-style: none;
  margin: 0;
  padding: 0;
}

.lines li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 0.75rem;
  align-items: baseline;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--p-content-border-color, #e5e7eb);
}

.name {
  overflow-wrap: anywhere;
}

.qty {
  color: var(--p-text-muted-color, #64748b);
}

.amount {
  font-weight: 600;
}

.totals {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 1rem;
}

.totals div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
</style>
