
<script setup>
import { Plus, Heart } from 'lucide-vue-next'

defineProps({
  product: {
    type: Object,
    required: true,
    validator: (product) => {
      return (
        typeof product.id !== 'undefined' &&
        typeof product.name === 'string' &&
        typeof product.price === 'number' &&
        typeof product.image === 'string'
      )
    },
  },
})

const emit = defineEmits(['add'])

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
}
</script>

<template>
  <article class="product-card">

    <!-- PRODUCT IMAGE -->
    <div class="product-image">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
      />

      <span
        v-if="product.tag"
        class="product-tag"
      >
        {{ product.tag }}
      </span>

      <button
        type="button"
        class="favorite-button"
        aria-label="Tandai favorit"
      >
        <Heart :size="17" />
      </button>
    </div>

    <!-- PRODUCT CONTENT -->
    <div class="product-content">

      <span class="product-category">
        {{ product.category }}
      </span>

      <h3>{{ product.name }}</h3>

      <p class="product-description">
        {{ product.description }}
      </p>

      <!-- PRODUCT FOOTER -->
      <div class="product-footer">

        <strong class="product-price">
          {{ formatPrice(product.price) }}
        </strong>

        <button
          type="button"
          class="add-product-button"
          @click="emit('add', product)"
        >
          <Plus :size="16" />
          <span>Tambah</span>
        </button>

      </div>
    </div>

  </article>
</template>

<style scoped>
/* =================================
   PRODUCT CARD
================================= */

.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;

  background: white;
  border: 1px solid var(--color-border);
  border-radius: 22px;
  overflow: hidden;

  transition:
    transform .25s ease,
    box-shadow .25s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-soft);
}

/* =================================
   PRODUCT IMAGE
================================= */

.product-image {
  position: relative;
  width: 100%;
  height: 250px;
  flex-shrink: 0;
  overflow: hidden;

  background: var(--color-cream-dark);
}

.product-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;

  transition: transform .4s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

/* PRODUCT TAG */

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

/* FAVORITE BUTTON */

.favorite-button {
  position: absolute;
  top: 12px;
  right: 12px;

  width: 36px;
  height: 36px;
  padding: 0;

  display: grid;
  place-items: center;

  background: white;
  color: var(--color-primary);
  border: none;
  border-radius: 50%;

  cursor: pointer;
  transition: transform .2s ease;
}

.favorite-button:hover {
  transform: scale(1.1);
}

/* =================================
   PRODUCT CONTENT
================================= */

.product-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;

  padding: 20px;
}

/* CATEGORY */

.product-category {
  color: var(--color-primary);

  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* PRODUCT NAME */

.product-content h3 {
  font-family: var(--font-heading);
  font-size: 21px;
  line-height: 1.3;

  margin: 8px 0;
  overflow-wrap: anywhere;
}

/* PRODUCT DESCRIPTION */

.product-description {
  color: var(--color-muted);

  font-size: 12px;
  line-height: 1.7;

  margin: 0;

  /* Menyamakan ruang deskripsi */
  min-height: 61px;
}

/* =================================
   PRODUCT FOOTER
================================= */

.product-footer {
  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-top: auto;
  padding-top: 18px;
}

/* PRICE */

.product-price {
  display: block;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}

/* ADD BUTTON */

.add-product-button {
  width: 100%;
  min-height: 42px;
  padding: 10px 14px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;

  background: var(--color-primary);
  color: white;

  border: none;
  border-radius: 30px;

  font-family: inherit;
  font-size: 11px;
  font-weight: 700;

  cursor: pointer;

  transition:
    background .2s ease,
    transform .2s ease;
}

.add-product-button:hover {
  background: var(--color-primary-dark);
}

.add-product-button:active {
  transform: scale(.97);
}

.add-product-button:focus-visible,
.favorite-button:focus-visible {
  outline: 2px solid var(--color-gold);
  outline-offset: 3px;
}

/* =================================
   TABLET
================================= */

@media (max-width: 768px) {
  .product-image {
    height: 175px;
  }

  .product-content {
    padding: 14px;
  }

  .product-content h3 {
    font-size: 17px;
    line-height: 1.3;
  }

  .product-description {
    font-size: 11px;
    line-height: 1.6;
    min-height: 53px;
  }

  .product-footer {
    gap: 10px;
    padding-top: 16px;
  }

  .add-product-button {
    min-height: 38px;
  }
}

/* =================================
   SMALL MOBILE
================================= */

@media (max-width: 380px) {
  .product-image {
    height: 145px;
  }

  .product-content {
    padding: 11px;
  }

  .product-content h3 {
    font-size: 15px;
  }

  .product-description {
    font-size: 10px;
    min-height: 50px;
  }

  .product-price {
    font-size: 12px;
  }

  .add-product-button {
    min-height: 36px;
    font-size: 10px;
    padding: 8px 10px;
  }
}

/* REDUCE MOTION */

@media (prefers-reduced-motion: reduce) {
  .product-card,
  .product-image img,
  .favorite-button,
  .add-product-button {
    transition: none;
  }
}
</style>