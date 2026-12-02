<script setup>
import { ArrowRight, Star } from 'lucide-vue-next'
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-grid">

      <!-- Hero Content -->
      <div v-reveal class="hero-content">

        <div class="hero-label">
          <span class="label-dot"></span>
          Freshly baked, every morning
        </div>

        <h1>
          Kebahagiaan Kecil,
          <span>Baru Dipanggang.</span>
        </h1>

        <p class="hero-description">
          Dibuat dengan cinta, dipanggang segar setiap pagi,
          dan siap membuat harimu lebih manis.
          Nikmati kelezatan roti artisan dari Madona.
        </p>

        <div class="hero-buttons">
          <a href="#products" class="btn-primary">
            Jelajahi Menu
            <ArrowRight :size="17" />
          </a>

          <a href="#about" class="btn-secondary">
            Cerita Madona
          </a>
        </div>

        <!-- Rating -->
        <div class="hero-rating">
          <div class="rating-stars">
            <Star
              v-for="i in 5"
              :key="i"
              :size="15"
              fill="currentColor"
            />
          </div>

          <div class="rating-info">
            <strong>4.9 / 5.0</strong>
            <span>Dipercaya pelanggan pecinta roti</span>
          </div>
        </div>

      </div>

      <!-- Hero Image -->
      <div v-reveal="{ delay: 140 }" class="hero-visual">

        <div class="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85"
            alt="Roti artisan fresh dari oven Madona"
          />
        </div>

        <!-- Floating Badge -->
        <div class="fresh-badge">
          <span>Fresh</span>
          <span class="badge-heart">♡</span>
          <span>Every Day</span>
        </div>

        <!-- Image Caption -->
        <div class="hero-image-caption">
          <span class="caption-icon">✦</span>
          A little warmth in every bite.
        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 80px 0 95px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;

  align-items: center;
  gap: 65px;
}

.hero-content {
  position: relative;
}

.hero-label {
  display: inline-flex;
  align-items: center;
  gap: 9px;

  padding: 9px 14px;

  background: var(--color-primary-soft);
  color: var(--color-primary-dark);

  border-radius: 50px;

  font-size: 11px;
  font-weight: 700;

  margin-bottom: 25px;
}

.label-dot {
  width: 7px;
  height: 7px;

  background: var(--color-primary);
  border-radius: 50%;
}

.hero-content h1 {
  font-family: var(--font-heading);
  font-size: clamp(45px, 5vw, 68px);

  line-height: 1.12;
  letter-spacing: -1.8px;

  margin-bottom: 24px;
}

.hero-content h1 span {
  display: block;
  color: var(--color-primary);
}

.hero-description {
  max-width: 490px;

  color: var(--color-muted);
  font-size: 15px;

  line-height: 1.9;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 30px;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 15px 22px;

  border-radius: 50px;

  font-size: 13px;
  font-weight: 700;

  transition: 0.25s;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
}

.btn-primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-3px);
}

.btn-secondary {
  background: white;
  color: var(--color-dark);

  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  background: var(--color-cream-dark);
  transform: translateY(-3px);
}

.hero-rating {
  display: flex;
  align-items: center;
  gap: 14px;

  margin-top: 35px;
}

.rating-stars {
  display: flex;
  gap: 3px;

  color: var(--color-gold);
}

.rating-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rating-info strong {
  font-size: 12px;
}

.rating-info span {
  font-size: 11px;
  color: var(--color-muted);
}

.hero-visual {
  position: relative;
}

.hero-image-wrapper {
  overflow: hidden;

  border-radius: 35px;

  background: var(--color-cream-dark);
}

.hero-image-wrapper img {
  width: 100%;
  height: 460px;

  object-fit: cover;

  transition: transform 0.5s;
}

.hero-image-wrapper:hover img {
  transform: scale(1.04);
}

.fresh-badge {
  position: absolute;
  top: -25px;
  right: -20px;

  width: 105px;
  height: 105px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: var(--color-gold);
  color: var(--color-dark);

  border-radius: 50%;
  border: 6px solid var(--color-cream);

  transform: rotate(9deg);

  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 15px;
}

.badge-heart {
  font-size: 20px;
  line-height: 1;
}

.hero-image-caption {
  position: absolute;
  bottom: 20px;
  left: 20px;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 17px;

  background: rgba(255, 248, 237, 0.95);
  border-radius: 50px;

  font-size: 11px;
  font-weight: 600;
}

.caption-icon {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .hero {
    padding: 48px 0 60px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-content h1 {
    font-size: clamp(40px, 10vw, 53px);
  }

  .hero-description {
    font-size: 13px;
  }

  .hero-buttons {
    gap: 10px;
  }

  .btn-primary,
  .btn-secondary {
    padding: 14px 18px;
    font-size: 12px;
  }

  .hero-image-wrapper {
    border-radius: 25px;
  }

  .hero-image-wrapper img {
    height: 290px;
  }

  .fresh-badge {
    width: 85px;
    height: 85px;

    top: -15px;
    right: 10px;

    font-size: 13px;
    border-width: 4px;
  }

  .badge-heart {
    font-size: 17px;
  }

  .hero-image-caption {
    bottom: 15px;
    left: 15px;

    padding: 10px 14px;
    font-size: 10px;
  }
}

@media (max-width: 380px) {
  .hero-buttons {
    flex-direction: column;
  }

  .hero-buttons a {
    width: 100%;
  }
}
</style>