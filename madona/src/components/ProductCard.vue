<script setup>
import { Plus, Heart } from 'lucide-vue-next'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['add'])
</script>

<template>
  <article class="product-card">

    <div class="product-image">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
      />

      <span class="product-tag">
        {{ product.tag }}
      </span>

      <button
        class="favorite-button"
        aria-label="Tandai favorit"
      >
        <Heart :size="17" />
      </button>
    </div>

    <div class="product-content">
      <span class="product-category">
        {{ product.category }}
      </span>

      <h3>{{ product.name }}</h3>

      <p>{{ product.description }}</p>

      <div class="product-footer">
        <strong>
          {{ formatPrice(product.price) }}
        </strong>

        <button
          class="add-product-button"
          @click="emit('add', product)"
        >
          <Plus :size="16" />
          Tambah
        </button>
      </div>
    </div>

  </article>
</template>

<script>
export function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
}
</script>

<style scoped>
.product-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 22px;
  overflow: hidden;
  transition: transform .25s, box-shadow .25s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-soft);
}

.product-image {
  height: 250px;
  position: relative;
  overflow: hidden;
  background: var(--color-cream-dark);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .4s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 7px 12px;
  background: var(--color-gold);
  border-radius: 30px;
  font-size: 10px;
  font-weight: 700;
}

.favorite-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: white;
  color: var(--color-primary);
}

.product-content {
  padding: 20px;
}

.product-category {
  color: var(--color-primary);
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

.product-content h3 {
  font-family: var(--font-heading);
  font-size: 21px;
  margin: 8px 0;
}

.product-content p {
  font-size: 12px;
  line-height: 1.7;
  color: var(--color-muted);
  min-height: 42px;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}

.product-footer strong {
  font-size: 13px;
}

.add-product-button {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--color-primary);
  color: white;
  border-radius: 30px;
  padding: 10px 14px;
  font-size: 11px;
  font-weight: 700;
  transition: .2s;
}

.add-product-button:hover {
  background: var(--color-primary-dark);
}

@media(max-width:768px) {
  .product-image {
    height: 175px;
  }

  .product-content {
    padding: 14px;
  }

  .product-content h3 {
    font-size: 17px;
  }

  .product-content p {
    font-size: 11px;
    min-height: 54px;
  }

  .product-footer {
    flex-direction: column;
    align-items: stretch;
  }

  .add-product-button {
    justify-content: center;
  }
}

@media(max-width:380px) {
  .product-image {
    height: 145px;
  }
}
</style>