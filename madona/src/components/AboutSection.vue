
<template>
  <section id="about" class="about-section">
    <div class="container about-grid">

      <div v-reveal class="about-visual">
        <img
          src="https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1200&q=85"
          alt="Suasana hangat bakery"
          loading="lazy"
        />

        <div class="about-sticker">
          Made with<br/>
          <span>♡</span> love
        </div>
      </div>

      <div v-reveal="{ delay: 140 }" class="about-content">
        <span class="about-label">
          Cerita Madona
        </span>

        <h2>
          Dipanggang dengan Cinta,
          <span>Dibagikan dengan Bahagia.</span>
        </h2>

        <p>
          Madona lahir dari keinginan sederhana:
          menghadirkan aroma roti segar yang
          membuat setiap pagi terasa lebih hangat.
        </p>

        <p>
          Kami percaya bahwa kebahagiaan tidak selalu
          datang dari hal besar. Kadang, sepotong roti
          hangat, secangkir kopi, dan waktu bersama
          orang tersayang sudah cukup.
        </p>

        <div class="about-highlights">
          <div>
            <strong>Fresh</strong>
            <span>Dipanggang setiap hari</span>
          </div>

          <div>
            <strong>Quality</strong>
            <span>Bahan pilihan berkualitas</span>
          </div>
        </div>

        <a href="#products" class="about-link">
          Kenali menu kami
          <span>→</span>
        </a>
      </div>

    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding: 90px 0;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 65px;
}

.about-visual {
  position: relative;
}

.about-visual img {
  width: 100%;
  height: 430px;
  object-fit: cover;
  border-radius: 30px;
}

.about-sticker {
  position: absolute;
  bottom: -25px;
  left: -20px;

  width: 100px;
  height: 100px;

  display: grid;
  place-content: center;

  text-align: center;

  background: var(--color-gold);
  border: 5px solid var(--color-cream);
  border-radius: 50%;

  font-family: var(--font-heading);
  font-weight: 600;
  transform: rotate(-9deg);
}

.about-sticker span {
  color: var(--color-primary);
}

.about-label {
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 11px;
  font-weight: 700;
}

.about-content h2 {
  font-family: var(--font-heading);
  font-size: 42px;
  line-height: 1.2;
  margin: 18px 0 25px;
}

.about-content h2 span {
  color: var(--color-primary);
}

.about-content p {
  font-size: 14px;
  line-height: 1.9;
  color: var(--color-muted);
  margin-bottom: 16px;
}

.about-highlights {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 25px;
}

.about-highlights div {
  background: var(--color-cream-dark);
  border-radius: 16px;
  padding: 20px;
}

.about-highlights strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 21px;
  color: var(--color-primary);
  margin-bottom: 7px;
}

.about-highlights span {
  font-size: 11px;
  color: var(--color-muted);
}

.about-link {
  display: inline-flex;
  gap: 10px;
  align-items: center;

  color: var(--color-primary);
  font-size: 13px;
  font-weight: 700;

  margin-top: 25px;
}

@media(max-width:768px) {
  .about-section {
    padding: 60px 0;
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .about-visual img {
    height: 280px;
  }

  .about-sticker {
    left: 5px;
    width: 85px;
    height: 85px;
  }

  .about-content h2 {
    font-size: 35px;
  }

  .about-content p {
    font-size: 13px;
  }
}
</style>
