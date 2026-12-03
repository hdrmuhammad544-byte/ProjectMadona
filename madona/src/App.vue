
<script setup>
import { ref, computed } from 'vue'

import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import ProductSection from './components/ProductSection.vue'
import AboutSection from './components/AboutSection.vue'
import FeatureSection from './components/FeatureSection.vue'
import TestimonialSection from './components/TestimonialSection.vue'
import PromoSection from './components/PromoSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
import CartDrawer from './components/CartDrawer.vue'

const cart = ref([])
const cartOpen = ref(false)

const cartCount = computed(() =>
  cart.value.reduce(
    (total, item) => total + item.quantity,
    0
  )
)

function addToCart(product) {
  const existing = cart.value.find(
    item => item.id === product.id
  )

  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      ...product,
      quantity: 1,
    })
  }

  cartOpen.value = true
}

function increaseQuantity(id) {
  const item = cart.value.find(
    product => product.id === id
  )

  if (item) item.quantity++
}

function decreaseQuantity(id) {
  const item = cart.value.find(
    product => product.id === id
  )

  if (!item) return

  item.quantity--

  if (item.quantity <= 0) {
    removeItem(id)
  }
}

function removeItem(id) {
  cart.value = cart.value.filter(
    item => item.id !== id
  )
}

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(price)
    .replace(/\u00a0/g, ' ')
}

function checkoutWhatsApp() {
  if (!cart.value.length) return

  const phone = '6285156262510'

  const orderItems = cart.value.map((item, index) => {
    const subtotal = formatPrice(item.price * item.quantity)
    return `${index + 1}. ${item.name} (${item.quantity}x @ ${formatPrice(item.price)}) = ${subtotal}`
  })

  const totalItems = cart.value.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  const total = cart.value.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const message = [
    'Halo *Madona Donuts*! Saya ingin memesan:',
    '',
    ...orderItems,
    '',
    `Total Item: ${totalItems} pcs`,
    `*Total Harga: ${formatPrice(total)}*`,
    '',
    'Mohon konfirmasi pesanan saya ya. Terima kasih!',
  ].join('\n')

  const url =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>


<template>
  <div class="app">

    <Navbar
      :cart-count="cartCount"
      @open-cart="cartOpen = true"
    />

    <main>
      <!-- HERO SECTION -->
      <HeroSection />

      <!-- PROMO SECTION -->
      <PromoSection />

      <!-- PRODUCT SECTION -->
      <ProductSection
        @add-to-cart="addToCart"
      />

      <!-- ABOUT SECTION -->
      <AboutSection />

      <!-- FEATURE SECTION -->
      <FeatureSection />

      <!-- TESTIMONIAL SECTION -->
      <TestimonialSection />

      <!-- CONTACT SECTION -->
      <ContactSection />
    </main>

    <!-- FOOTER -->
    <FooterSection />

    <!-- CART DRAWER -->
    <CartDrawer
      :open="cartOpen"
      :cart="cart"
      @close="cartOpen = false"
      @increase="increaseQuantity"
      @decrease="decreaseQuantity"
      @remove="removeItem"
      @checkout="checkoutWhatsApp"
    />

  </div>
</template>