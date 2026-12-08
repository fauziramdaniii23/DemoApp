<script setup lang="ts">
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import { computed } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useCartStore } from '@/stores/cart'
import type { CartViewLine } from '@/types/cart'
import { formatCurrency } from '@/utils/currency'
import { maxAlignedQuantity } from '@/utils/quantity'

const props = defineProps<{
  line: CartViewLine
}>()

const cart = useCartStore()
const confirm = useConfirm()

const maxQuantity = computed(() =>
  maxAlignedQuantity(props.line.product.stock, props.line.product.quantityStep),
)

function onQuantityInput(value: number | null) {
  cart.setQuantity(props.line.productId, value)
}

function requestRemove() {
  confirm.require({
    header: 'Hapus item',
    message: `Hapus ${props.line.product.name} dari keranjang?`,
    icon: 'pi pi-exclamation-triangle',
    rejectLabel: 'Batal',
    acceptLabel: 'Hapus',
    rejectProps: {
      label: 'Batal',
      severity: 'secondary',
      outlined: true,
    },
    acceptProps: {
      label: 'Hapus',
      severity: 'danger',
    },
    accept: () => {
      cart.removeItem(props.line.productId)
    },
  })
}
</script>

<template>
  <article class="line">
    <div class="swatch" :style="{ background: line.product.accent }" aria-hidden="true">
      {{ line.product.name.slice(0, 1) }}
    </div>
    <div class="details">
      <h3>{{ line.product.name }}</h3>
      <p>{{ formatCurrency(line.product.price) }}</p>
      <p v-if="line.product.quantityStep > 1" class="step">
        Langkah {{ line.product.quantityStep }}
      </p>
      <div class="controls">
        <InputNumber
          :model-value="line.quantity"
          :step="line.product.quantityStep"
          :min="0"
          :max="maxQuantity"
          show-buttons
          button-layout="horizontal"
          :allow-empty="false"
          :aria-label="`Jumlah ${line.product.name}`"
          @update:model-value="onQuantityInput"
        />
        <Button
          icon="pi pi-trash"
          severity="danger"
          text
          rounded
          aria-label="Hapus item"
          @click="requestRemove"
        />
      </div>
    </div>
    <p class="line-total">{{ formatCurrency(line.lineTotal) }}</p>
  </article>
</template>

<style scoped>
.line {
  display: grid;
  grid-template-columns: 3.25rem minmax(0, 1fr) auto;
  gap: 0.75rem;
  align-items: start;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--p-content-border-color, #e5e7eb);
}

.swatch {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 0.6rem;
  color: #fff;
  font-weight: 700;
}

h3,
p {
  margin: 0;
}

h3 {
  font-size: 0.95rem;
  line-height: 1.3;
}

.details > p {
  margin-top: 0.15rem;
  color: var(--p-text-muted-color, #64748b);
  font-size: 0.85rem;
}

.step {
  font-size: 0.78rem;
}

.controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.55rem;
}

.controls :deep(.p-inputnumber) {
  width: 8.5rem;
}

.line-total {
  font-weight: 700;
  font-size: 0.92rem;
}

@media (max-width: 480px) {
  .line {
    grid-template-columns: 3.25rem minmax(0, 1fr);
  }

  .line-total {
    grid-column: 2;
  }
}
</style>
