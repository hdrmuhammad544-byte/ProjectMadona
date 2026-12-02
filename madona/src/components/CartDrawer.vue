
<script setup>
import { computed } from 'vue'
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
} from 'lucide-vue-next'

const props = defineProps({
  open: Boolean,
  cart: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits([
  'close',
  'increase',
  'decrease',
  'remove',
  'checkout',
])

const total = computed(() =>
  props.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
)

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
}
</script>

<template>
  <div
    v-if="open"
    class="cart-overlay"
    @click.self="emit('close')"
  >
    <aside class="cart-drawer">

      <div class="cart-header">
        <div>
          <span class="cart-label">Pesananmu</span>
          <h2>Keranjang</h2>
        </div>

        <button
          class="close-cart"
          @click="emit('close')"
          aria-label="Tutup keranjang"
        >
          <X />
        </button>
      </div>

      <div v-if="cart.length === 0" class="empty-cart">
        <ShoppingBag :size="45" />

        <h3>Keranjang masih kosong</h3>

        <p>
          Yuk, pilih roti favoritmu dan
          buat harimu lebih manis.
        </p>

        <button
          class="continue-button"
          @click="emit('close')"
        >
          Jelajahi Menu
        </button>
      </div>

      <div v-else class="cart-body">

        <div class="cart-items">
          <article
            v-for="item in cart"
            :key="item.id"
            class="cart-item"
          >
            <img
              :src="item.image"
              :alt="item.name"
            />

            <div class="cart-item-info">
              <h3>{{ item.name }}</h3>

              <strong>
                {{ formatPrice(item.price) }}
              </strong>

              <div class="quantity-control">
                <button
                  @click="emit('decrease', item.id)"
                  aria-label="Kurangi jumlah"
                >
                  <Minus :size="14"/>
                </button>

                <span>{{ item.quantity }}</span>

                <button
                  @click="emit('increase', item.id)"
                  aria-label="Tambah jumlah"
                >
                  <Plus :size="14"/>
                </button>
              </div>
            </div>

            <button
              class="delete-item"
              @click="emit('remove', item.id)"
              aria-label="Hapus item"
            >
              <Trash2 :size="17"/>
            </button>
          </article>
        </div>

        <div class="cart-summary">
          <div class="summary-row">
            <span>Subtotal</span>
            <strong>{{ formatPrice(total) }}</strong>
          </div>

          <p>
            Ongkir dan detail pesanan
            akan dikonfirmasi melalui WhatsApp.
          </p>

          <button
            class="checkout-button"
            @click="emit('checkout')"
          >
            Checkout WhatsApp
            <ArrowRight :size="17"/>
          </button>
        </div>

      </div>

    </aside>
  </div>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;

  background: rgba(30, 25, 22, .45);

  display: flex;
  justify-content: flex-end;
}

.cart-drawer {
  width: min(480px, 100%);
  height: 100%;

  display: flex;
  flex-direction: column;

  background: var(--color-cream);
  padding: 28px;

  animation: slide-in .25s ease;
}

@keyframes slide-in {
  from {
    transform: translateX(30px);
    opacity: .5;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding-bottom: 22px;
  border-bottom: 1px solid var(--color-border);
}

.cart-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--color-primary);
  font-weight: 700;
}

.cart-header h2 {
  font-family: var(--font-heading);
  font-size: 30px;
  margin-top: 5px;
}

.close-cart {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--color-cream-dark);
  display: grid;
  place-items: center;
}

.cart-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.cart-items {
  overflow-y: auto;
  flex: 1;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 14px;

  padding: 20px 0;

  border-bottom: 1px solid var(--color-border);
}

.cart-item img {
  width: 90px;
  height: 90px;
  border-radius: 15px;
  object-fit: cover;
}

.cart-item-info {
  flex: 1;
}

.cart-item-info h3 {
  font-family: var(--font-heading);
  font-size: 17px;
  margin-bottom: 7px;
}

.cart-item-info strong {
  font-size: 12px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}

.quantity-control button {
  width: 29px;
  height: 29px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: white;
  border: 1px solid var(--color-border);
}

.quantity-control span {
  font-size: 12px;
}

.delete-item {
  background: transparent;
  color: var(--color-muted);
  padding: 8px;
}

.cart-summary {
  border-top: 1px solid var(--color-border);
  padding-top: 22px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.summary-row strong {
  font-size: 17px;
}

.cart-summary p {
  font-size: 11px;
  line-height: 1.7;
  color: var(--color-muted);
  margin: 15px 0;
}

.checkout-button,
.continue-button {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;

  padding: 15px;
  border-radius: 50px;

  background: var(--color-primary);
  color: white;
  font-size: 13px;
  font-weight: 700;
}

.empty-cart {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
  color: var(--color-primary);
}

.empty-cart h3 {
  font-family: var(--font-heading);
  font-size: 24px;
  color: var(--color-dark);
  margin: 20px 0 10px;
}

.empty-cart p {
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.7;
  max-width: 260px;
  margin-bottom: 25px;
}

@media(max-width:500px) {
  .cart-drawer {
    padding: 22px;
  }

  .cart-item img {
    width: 75px;
    height: 75px;
  }
}
</style>