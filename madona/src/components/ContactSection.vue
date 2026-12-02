<script setup>
import {
  MapPin,
  Clock,
  Phone,
  ArrowRight,
} from 'lucide-vue-next'

const storeAddress =
  'Jalan Pati - Purwodadi Sukolilo, rt : 04/02, Ledok, Sukolilo, Pati Regency, Central Java 59172'

const mapEmbedUrl =
  'https://maps.google.com/maps?q=Madona%20Donuts%2C%20Sukolilo%2C%20Pati&t=&z=17&ie=UTF8&iwloc=&output=embed'

const mapExternalUrl =
  'https://www.google.com/maps/search/?api=1&query=Madona+Donuts,+Jalan+Pati+-+Purwodadi+Sukolilo,+Ledok,+Sukolilo,+Pati+Regency,+Central+Java+59172'
</script>

<template>
  <section id="contact" class="contact-section">
    <div class="container contact-grid">

      <div v-reveal class="contact-content">
        <span class="contact-label">
          Temukan kami
        </span>

        <h2>
          Yuk Mampir ke
          <span>Madona.</span>
        </h2>

        <p class="contact-description">
          Kami siap menyambutmu dengan aroma
          roti segar dan suasana hangat.
        </p>

        <div class="contact-items">

          <div class="contact-item">
            <div class="contact-icon">
              <MapPin :size="20"/>
            </div>

            <div>
              <strong>Lokasi Toko</strong>
              <p>
              Jalan Pati - Purwodadi Sukolilo, Rt : 04/02, Ledok, 
              Sukolilo, Pati Regency, Central Java 59172
              </p>
            </div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">
              <Clock :size="20"/>
            </div>

            <div>
              <strong>Jam Operasional</strong>
              <p>
                Setiap Hari • 07.00–20.00 WIB
              </p>
            </div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">
              <Phone :size="20"/>
            </div>

            <div>
              <strong>WhatsApp</strong>
              <p>
                +62 851-5626-2510
              </p>
            </div>
          </div>

        </div>

        <a
          href="https://wa.me/6285156262510?text=Halo%20Madona%20Donuts!%20Saya%20ingin%20bertanya%20mengenai%20menu%20dan%20pemesanan."
          target="_blank"
          rel="noopener noreferrer"
          class="contact-button"
        >
          Hubungi Madona
          <ArrowRight :size="17"/>
        </a>
      </div>

      <div v-reveal="{ delay: 140 }" class="contact-map">
        <div class="map-visual">
          <iframe
            :src="mapEmbedUrl"
            title="Lokasi Madona Donuts di Google Maps"
            class="map-iframe"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>

          <div class="map-footer">
            <div class="map-footer-info">
              <div class="map-footer-title">
                <span class="map-pin-badge">
                  <MapPin :size="15" />
                </span>
                <h3>Madona Donuts</h3>
              </div>

              <p>{{ storeAddress }}</p>
            </div>

            <a
              :href="mapExternalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="map-open-link"
            >
              Buka Google Maps
              <ArrowRight :size="15" />
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: 90px 0;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.contact-label {
  color: var(--color-primary);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
}

.contact-content h2 {
  font-family: var(--font-heading);
  font-size: 43px;
  line-height: 1.2;
  margin: 18px 0;
}

.contact-content h2 span {
  color: var(--color-primary);
}

.contact-description {
  font-size: 13px;
  color: var(--color-muted);
  line-height: 1.8;
}

.contact-items {
  display: flex;
  flex-direction: column;
  gap: 23px;
  margin: 35px 0;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.contact-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;

  display: grid;
  place-items: center;

  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.contact-item strong {
  display: block;
  font-size: 12px;
  margin-bottom: 6px;
}

.contact-item p {
  font-size: 12px;
  color: var(--color-muted);
  line-height: 1.7;
}

.contact-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  padding: 15px 22px;

  background: var(--color-primary);
  color: white;

  border-radius: 50px;

  font-size: 12px;
  font-weight: 700;
}

.map-visual {
  position: relative;
  overflow: hidden;
  border-radius: 30px;
  border: 1px solid var(--color-border);
  background: white;
  box-shadow: var(--shadow-soft);
}

.map-iframe {
  width: 100%;
  height: 340px;
  border: 0;
  display: block;
}

.map-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  background: var(--color-cream);
  border-top: 1px solid var(--color-border);
}

.map-footer-info {
  min-width: 0;
}

.map-footer-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.map-pin-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  flex-shrink: 0;
}

.map-footer h3 {
  font-family: var(--font-heading);
  font-size: 18px;
}

.map-footer p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--color-muted);
}

.map-open-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 10px 16px;
  border-radius: 50px;
  background: var(--color-primary);
  color: white;
  font-size: 11px;
  font-weight: 700;
  transition: background 0.2s, transform 0.2s;
}

.map-open-link:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
}

@media(max-width:768px) {
  .contact-section {
    padding: 60px 0;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .contact-content h2 {
    font-size: 35px;
  }

  .map-iframe {
    height: 270px;
  }

  .map-footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 18px;
  }
}
</style>
