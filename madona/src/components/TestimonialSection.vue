<script setup>
const testimonials = [
  {
    name: 'Clara Wijaya',
    role: 'Pelanggan akhir pekan',
    initial: 'C',
    message: 'Croissant-nya renyah di luar dan aroma menteganya enak banget. Jadi favorit untuk teman kopi pagi!',
  },
  {
    name: 'Marco Pratama',
    role: 'Pecinta roti',
    initial: 'M',
    message: 'Soft Milk Bread-nya lembut sekali. Rasanya cocok untuk sarapan atau sekadar camilan.',
  },
  {
    name: 'Nadia Hartono',
    role: 'Pelanggan Madona',
    initial: 'N',
    message: 'Packaging-nya cantik dan produknya enak. Cocok juga untuk hadiah orang tersayang.',
  },
]
</script>

<template>
  <section class="testimonial-section">
    <div class="container">

      <div v-reveal class="section-heading">
        <span class="section-label">
          Cerita pelanggan
        </span>

        <h2>
          Kata Mereka tentang
          <span>Madona</span>
        </h2>

        <p>
          Setiap cerita manis membuat perjalanan
          kami menjadi lebih berarti.
        </p>
      </div>

      <div class="testimonial-grid">
        <article
          v-for="(item, index) in testimonials"
          :key="item.name"
          v-reveal="{ delay: index * 110 }"
          class="testimonial-card"
        >
          <div class="stars">★★★★★</div>

          <blockquote>
            "{{ item.message }}"
          </blockquote>

          <div class="testimonial-person">
            <div class="person-avatar">
              {{ item.initial }}
            </div>

            <div>
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<style scoped>
.testimonial-section {
  padding: 90px 0;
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
  font-size: 13px;
  line-height: 1.8;
  color: var(--color-muted);
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.testimonial-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 22px;
  padding: 28px;
}

.stars {
  color: var(--color-gold);
  letter-spacing: 3px;
}

.testimonial-card blockquote {
  font-size: 13px;
  line-height: 1.9;
  color: var(--color-muted);
  margin: 20px 0 28px;
}

.testimonial-person {
  display: flex;
  align-items: center;
  gap: 12px;
}

.person-avatar {
  width: 43px;
  height: 43px;
  border-radius: 50%;

  display: grid;
  place-items: center;

  background: var(--color-primary-soft);
  color: var(--color-primary);

  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 600;
}

.testimonial-person strong,
.testimonial-person span {
  display: block;
}

.testimonial-person strong {
  font-size: 12px;
}

.testimonial-person span {
  color: var(--color-muted);
  font-size: 10px;
  margin-top: 4px;
}

@media(max-width:768px) {
  .testimonial-section {
    padding: 60px 0;
  }

  .section-heading h2 {
    font-size: 33px;
  }

  .testimonial-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .testimonial-card {
    padding: 22px;
  }
}
</style>
