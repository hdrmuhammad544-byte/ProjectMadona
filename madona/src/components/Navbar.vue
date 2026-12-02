
<script setup>
import { ref } from 'vue'
import {
  Menu,
  X,
  ShoppingBag,
} from 'lucide-vue-next'

const props = defineProps({
  cartCount: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['open-cart'])

const menuOpen = ref(false)

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Menu Kami', href: '#products' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Kontak', href: '#contact' },
]

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="container navbar-inner">

      <!-- LOGO -->
      <a
        href="#home"
        class="brand"
        @click="closeMenu"
      >
        <img
          src="../assets/styles/Logo Madona.png"
          alt="Madona Bakery Logo"
          class="brand-image"
        />
      </a>

      <!-- DESKTOP NAVIGATION -->
      <nav class="desktop-nav">
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- ACTIONS -->
      <div class="navbar-actions">

        <!-- CART -->
        <button
          class="cart-button"
          @click="emit('open-cart')"
          aria-label="Buka keranjang"
        >
          <ShoppingBag :size="18"/>

          <span
            v-if="cartCount > 0"
            class="cart-count"
          >
            {{ cartCount }}
          </span>
        </button>

        <!-- ORDER BUTTON -->
        <a
          href="#products"
          class="navbar-order"
        >
          Pesan Sekarang
        </a>

        <!-- MOBILE MENU -->
        <button
          class="mobile-menu-toggle"
          @click="menuOpen = !menuOpen"
          :aria-expanded="menuOpen"
          aria-label="Toggle menu"
        >
          <X v-if="menuOpen"/>
          <Menu v-else/>
        </button>

      </div>
    </div>

    <!-- MOBILE NAVIGATION -->
    <div
      v-if="menuOpen"
      class="mobile-nav"
    >
      <a
        v-for="link in navLinks"
        :key="link.label"
        :href="link.href"
        @click="closeMenu"
      >
        {{ link.label }}
      </a>

      <a
        href="#products"
        class="mobile-order"
        @click="closeMenu"
      >
        Pesan Sekarang
      </a>
    </div>

  </header>
</template>

<style scoped>
/* =========================
   NAVBAR
========================= */

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;

  background: rgba(255, 248, 237, 0.92);
  backdrop-filter: blur(14px);

  border-bottom: 1px solid rgba(185, 75, 90, 0.08);
}

.navbar-inner {
  height: 82px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* =========================
   LOGO
========================= */

.brand {
  display: flex;
  align-items: center;

  flex-shrink: 0;
  text-decoration: none;
}

.brand-image {
  width: 145px;
  height: 58px;

  object-fit: contain;
  object-position: left center;

  display: block;
}

/* =========================
   DESKTOP NAVIGATION
========================= */

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.desktop-nav a {
  font-size: 13px;
  font-weight: 600;

  color: var(--color-text);
  text-decoration: none;

  transition: color 0.2s ease;
}

.desktop-nav a:hover {
  color: var(--color-primary);
}

/* =========================
   ACTIONS
========================= */

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 13px;
}

/* CART */

.cart-button {
  position: relative;

  width: 42px;
  height: 42px;

  display: grid;
  place-items: center;

  background: var(--color-cream-dark);
  border: none;
  border-radius: 50%;

  cursor: pointer;
  transition: 0.2s ease;
}

.cart-button:hover {
  background: var(--color-primary-soft);
}

.cart-count {
  position: absolute;
  top: -2px;
  right: -2px;

  min-width: 18px;
  height: 18px;

  display: grid;
  place-items: center;

  background: var(--color-primary);
  color: white;

  border-radius: 50%;
  font-size: 10px;
  font-weight: 700;
}

/* ORDER BUTTON */

.navbar-order {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  background: var(--color-primary);
  color: white;

  padding: 14px 22px;
  border-radius: 50px;

  font-size: 12px;
  font-weight: 700;

  text-decoration: none;
  transition: 0.2s ease;
}

.navbar-order:hover {
  transform: translateY(-2px);
}

/* =========================
   MOBILE MENU BUTTON
========================= */

.mobile-menu-toggle {
  display: none;

  width: 42px;
  height: 42px;

  place-items: center;

  background: var(--color-cream-dark);
  border: none;
  border-radius: 12px;

  cursor: pointer;
}

/* =========================
   MOBILE NAVIGATION
========================= */

.mobile-nav {
  display: none;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 768px) {

  .navbar-inner {
    height: 72px;
  }

  .brand-image {
    width: 120px;
    height: 48px;
  }

  .desktop-nav {
    display: none;
  }

  .navbar-order {
    display: none;
  }

  .mobile-menu-toggle {
    display: grid;
  }

  .mobile-nav {
    display: flex;
    flex-direction: column;
    gap: 5px;

    padding: 15px 18px 22px;

    border-top: 1px solid var(--color-border);
  }

  .mobile-nav a {
    padding: 14px 10px;

    font-size: 14px;
    font-weight: 600;

    text-decoration: none;
    color: var(--color-text);

    border-radius: 12px;
  }

  .mobile-nav a:hover {
    background: var(--color-cream-dark);
  }

  .mobile-order {
    text-align: center;

    background: var(--color-primary);
    color: white !important;

    margin-top: 8px;
  }
}

@media (max-width: 380px) {

  .brand-image {
    width: 105px;
    height: 44px;
  }

  .navbar-actions {
    gap: 8px;
  }
}
</style>