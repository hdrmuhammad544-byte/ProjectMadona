<script setup>
import { ref, computed } from 'vue'
import ProductCard from './ProductCard.vue'
import { products } from '../data/products'

const emit = defineEmits(['add-to-cart'])

const categories = [
  'Semua Produk',
  'Doughnuts',
  'Hampers',
  'Cakes',
]

const selectedCategory = ref('Semua Produk')

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'Semua Produk') {
    return products
  }

  return products.filter(
    product => product.category === selectedCategory.value
  )
})
</script>

<template>
  <section id="products" class="products-section">
    <div class="container">

      <div v-reveal class="section-heading">
        <span class="section-label">Dari oven kami</span>

        <h2>
          Favorit Kecil
          <span>Kami</span>
        </h2>

        <p>
          Sajian hangat baru keluar dari oven
          untuk membuat setiap momen lebih manis.
        </p>
      </div>

      <!-- Filter -->
      <div v-reveal="{ delay: 100 }" class="product-filter">
        <button
          v-for="category in categories"
          :key="category"
          :class="{ active: selectedCategory === category }"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <!-- Product Grid -->
      <div class="product-grid">
        <div
          v-for="(product, index) in filteredProducts"
          :key="product.id"
          v-reveal="{ delay: (index % 3) * 120 }"
          class="product-card-wrap"
        >
          <ProductCard
            :product="product"
            @add="emit('add-to-cart', $event)"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.products-section {
  padding: 90px 0;
}

.section-heading {
  text-align: center;
  max-width: 650px;
  margin: 0 auto 35px;
}

.section-label {
  display: block;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 12px;
}

.section-heading h2 {
  font-family: var(--font-heading);
  font-size: 43px;
  line-height: 1.2;
  margin-bottom: 15px;
}

.section-heading h2 span {
  color: var(--color-primary);
}

.section-heading p {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.8;
}

.product-filter {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 35px;
}

.product-filter button {
  padding: 11px 20px;
  border-radius: 50px;
  background: white;
  border: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 700;
  transition: .2s;
}

.product-filter button:hover,
.product-filter button.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}


.product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
}

.product-card-wrap {
  display: flex;
  min-width: 0;
}

.product-card-wrap > :deep(.product-card) {
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
}

@media(max-width:768px) {
  .products-section {
    padding: 60px 0;
  }

  .section-heading h2 {
    font-size: 33px;
  }

  .section-heading p {
    font-size: 12px;
  }

  .product-filter {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
  }

  .product-filter button {
    white-space: nowrap;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}
</style>
