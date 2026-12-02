
<script setup>
import {
  Instagram,
  ArrowUp,
} from 'lucide-vue-next'

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}
</script>

<template>
  <footer class="footer">
    <div class="container">

      <div v-reveal class="footer-grid">

        <!-- BRAND -->
        <div class="footer-brand">

          <a href="#home" class="brand">
            <img
              src="../assets/styles/Logo Madona.png"
              alt="Madona Bakery Logo"
              class="brand-image"
            />
          </a>

          <p>
            Kebahagiaan kecil yang dipanggang
            segar setiap hari, dengan cinta
            dan bahan berkualitas.
          </p>

        </div>

        <!-- NAVIGATION -->
        <div class="footer-links">
          <h3>Jelajahi</h3>

          <a href="#home">Beranda</a>
          <a href="#products">Menu Kami</a>
          <a href="#about">Tentang Kami</a>
          <a href="#contact">Kontak</a>
        </div>

        <!-- INFORMATION -->
        <div class="footer-links">
          <h3>Informasi</h3>

          <a href="#contact">Lokasi Toko</a>
          <a href="#contact">Jam Operasional</a>
          <a href="#products">Produk</a>
        </div>

        <!-- SOCIAL MEDIA -->
        <div class="footer-links">
          <h3>Ikuti Kami</h3>

          <a
            href="https://www.instagram.com/madonat.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram :size="17"/>
            Instagram
          </a>
        </div>

      </div>

      <!-- FOOTER BOTTOM -->
      <div class="footer-bottom">

        <p>
          © {{ new Date().getFullYear() }} Madona Doughnuts.
          Hak cipta dilindungi.
        </p>

        <button
          class="back-to-top"
          @click="scrollToTop"
          aria-label="Kembali ke atas"
        >
          Kembali ke atas
          <ArrowUp :size="15"/>
        </button>

      </div>

    </div>
  </footer>
</template>

<style scoped>
/* =========================
   FOOTER
========================= */

.footer {
  background: var(--color-dark);
  color: white;

  padding: 65px 0 25px;
}

/* =========================
   GRID
========================= */

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
}

/* =========================
   LOGO
========================= */

.brand {
  display: inline-flex;
  align-items: center;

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
   BRAND DESCRIPTION
========================= */

.footer-brand p {
  font-size: 12px;
  line-height: 1.9;

  color: #c5b9a9;

  max-width: 270px;
  margin-top: 20px;
}

/* =========================
   FOOTER LINKS
========================= */

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.footer-links h3 {
  font-family: var(--font-heading);
  font-size: 17px;

  margin-bottom: 5px;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  font-size: 12px;
  color: #c5b9a9;

  text-decoration: none;

  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--color-gold);
}

/* =========================
   FOOTER BOTTOM
========================= */

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;

  border-top: 1px solid rgba(255, 255, 255, 0.15);

  padding-top: 22px;
  margin-top: 50px;
}

.footer-bottom p {
  color: #c5b9a9;
  font-size: 11px;
}

/* BACK TO TOP */

.back-to-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: var(--color-gold);
  background: transparent;

  border: none;

  font-size: 11px;
  cursor: pointer;

  transition: 0.2s ease;
}

.back-to-top:hover {
  transform: translateY(-2px);
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 768px) {

  .footer {
    padding: 45px 0 22px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px 20px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .brand-image {
    width: 120px;
    height: 48px;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
}
</style>
