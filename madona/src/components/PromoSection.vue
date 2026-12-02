
<script setup>
import { ArrowRight, Sparkles } from 'lucide-vue-next'
</script>

<template>
  <section class="promo-section">
    <div class="container">
      <div v-reveal class="promo-card">

        <div class="promo-content">
          <span class="promo-label">
            <Sparkles :size="15"/>
            A little treat for your day
          </span>

          <h2>
            Momen Manis
            <span>Dimulai dari Madona.</span>
          </h2>

          <p>
            Temukan roti favoritmu, nikmati kehangatan
            setiap gigitan, dan bagikan kebahagiaan
            bersama orang tersayang.
          </p>

          <a href="#products" class="promo-button">
            Jelajahi Menu
            <ArrowRight :size="17"/>
          </a>
        </div>

        <div class="promo-decoration">
          <span>♡</span>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.promo-section {
  padding: 30px 0 90px;
}

.promo-card {
  position: relative;
  overflow: hidden;

  background: var(--color-primary);
  color: white;

  border-radius: 30px;
  padding: 55px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.promo-content {
  max-width: 650px;
  position: relative;
  z-index: 2;
}

.promo-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  font-size: 11px;
  letter-spacing: 1px;
  font-weight: 700;

  color: var(--color-gold);
}

.promo-card h2 {
  font-family: var(--font-heading);
  font-size: 43px;
  line-height: 1.2;
  margin: 20px 0;
}

.promo-card h2 span {
  display: block;
  color: var(--color-gold);
}

.promo-card p {
  color: rgba(255,255,255,.85);
  font-size: 13px;
  line-height: 1.8;
  max-width: 500px;
}

.promo-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  background: var(--color-gold);
  color: var(--color-dark);

  padding: 15px 23px;
  border-radius: 50px;

  font-size: 12px;
  font-weight: 700;

  margin-top: 28px;
  transition: .2s;
}

.promo-button:hover {
  transform: translateY(-3px);
}

.promo-decoration {
  position: absolute;
  right: 8%;
  top: 50%;

  transform: translateY(-50%) rotate(15deg);

  width: 240px;
  height: 240px;

  border: 1px solid rgba(255,255,255,.25);
  border-radius: 50%;

  display: grid;
  place-items: center;

  font-size: 160px;
  color: rgba(255,255,255,.12);
}

@media(max-width:768px) {
  .promo-section {
    padding: 20px 0 60px;
  }

  .promo-card {
    padding: 32px 25px;
  }

  .promo-card h2 {
    font-size: 34px;
  }

  .promo-card p {
    font-size: 12px;
  }

  .promo-decoration {
    width: 130px;
    height: 130px;
    right: -40px;
    font-size: 85px;
  }
}
</style>
