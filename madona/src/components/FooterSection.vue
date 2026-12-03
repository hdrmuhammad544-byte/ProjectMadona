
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

        <!-- SOCIAL MEDIA -->
        <div class="footer-links">
          <h3>Ikuti Kami</h3>

          <!-- INSTAGRAM -->
          <a
            href="https://instagram.com/madonat.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram :size="19"/>
            Instagram
          </a>

          <!-- WHATSAPP -->
          <a
            href="https://wa.me/6285156262510?text=Halo%20Madona%20Doughnuts!%20Saya%20ingin%20bertanya%20mengenai%20menu%20dan%20pemesanan."
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.5 0 .17 5.33.17 11.88c0 2.1.55 4.15 1.6 5.96L.06 24l6.3-1.65a11.86 11.86 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.41-8.44ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.93-9.92a9.87 9.87 0 0 1 7.03 2.91 9.87 9.87 0 0 1 2.9 7.03c0 5.47-4.45 9.92-9.93 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.68-2.09-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
            </svg>

            WhatsApp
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
