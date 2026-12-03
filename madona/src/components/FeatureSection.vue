<script setup>
import {
  Sun,
  Heart,
  Sparkles,
  Wheat,
} from 'lucide-vue-next'

const features = [
  {
    icon: Sun,
    title: 'Fresh Setiap Hari',
    description: 'Diproduksi setiap hari dengan bahan berkualitas tinggi dan proses produksi yang higienis.',
  },
  {
    icon: Wheat,
    title: 'Bahan Berkualitas',
    description: 'Menggunakan bahan pilihan untuk rasa yang lebih istimewa.',
  },
  {
    icon: Heart,
    title: 'Dibuat dengan Cinta',
    description: 'Setiap sajian dibuat dengan perhatian dan ketelitian.',
  },
  {
    icon: Sparkles,
    title: 'Momen Lebih Manis',
    description: 'Teman sempurna untuk momen santai dan kebersamaan.',
  },
]
</script>

<template>
  <section class="feature-section">
    <div class="container">

      <div v-reveal class="section-heading">
        <span class="section-label">
          Kualitas dari hati
        </span>

        <h2>
          Mengapa Memilih
          <span>Madona?</span>
        </h2>

        <p>
          Kami percaya bahwa rasa terbaik lahir dari
          bahan berkualitas dan proses yang penuh perhatian.
        </p>
      </div>

      <div class="feature-grid">
        <div
          v-for="(feature, index) in features"
          :key="feature.title"
          v-reveal="{ delay: index * 110 }"
          class="feature-card-wrap"
        >
          <article class="feature-card">
            <div class="feature-icon">
              <component :is="feature.icon" :size="23"/>
            </div>

            <h3>{{ feature.title }}</h3>

            <p>{{ feature.description }}</p>
          </article>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.feature-section {
  padding: 90px 0;
  background: var(--color-cream-dark);
}

.section-heading {
  text-align: center;
  max-width: 650px;
  margin: 0 auto 40px;
}

.section-label {
  color: var(--color-primary);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
}

.section-heading h2 {
  font-family: var(--font-heading);
  font-size: 42px;
  margin: 14px 0;
}

.section-heading h2 span {
  color: var(--color-primary);
}

.section-heading p {
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.8;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature-card-wrap {
  display: flex;
}

.feature-card {
  width: 100%;
  background: var(--color-cream);
  border: 1px solid var(--color-border);
  border-radius: 22px;
  padding: 28px 23px;
  transition: .25s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-soft);
}

.feature-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;

  display: grid;
  place-items: center;

  color: var(--color-primary);
  background: var(--color-primary-soft);

  margin-bottom: 20px;
}

.feature-card h3 {
  font-family: var(--font-heading);
  font-size: 19px;
  margin-bottom: 12px;
}

.feature-card p {
  font-size: 12px;
  line-height: 1.8;
  color: var(--color-muted);
}

@media(max-width:768px) {
  .feature-section {
    padding: 60px 0;
  }

  .section-heading h2 {
    font-size: 33px;
  }

  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 13px;
  }

  .feature-card {
    padding: 18px;
  }

  .feature-card h3 {
    font-size: 17px;
  }

  .feature-card p {
    font-size: 11px;
  }
}
</style>
