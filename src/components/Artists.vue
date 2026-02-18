<template>
  <section class="artists" id="about">
    <div class="container">
      <h2 class="section-title">
        Melhores <span class="highlight">artistas</span>
      </h2>
      
      <div class="artists-grid">
        <div 
          v-for="artist in artists" 
          :key="artist.id"
          class="artist-card"
          :class="{ featured: artist.featured }"
          ref="artistItems"
        >
          <div 
            class="artist-avatar-large"
            :style="{ background: artist.gradient }"
          ></div>
          <h3 class="artist-name">{{ artist.name }}</h3>
          <p class="artist-photos">{{ artist.photos }}</p>
        </div>
      </div>

      <a href="#" class="view-all" @click.prevent>
        Ver todos os artistas
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="2"/>
        </svg>
      </a>
    </div>
  </section>
</template>

<script>
import { artists } from '../data.js'

export default {
  name: 'Artists',
  data() {
    return {
      artists
    }
  },
  mounted() {
    this.observeElements()
  },
  methods: {
    observeElements() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
          }
        })
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      })

      this.$refs.artistItems?.forEach(el => {
        if (el) {
          el.style.opacity = '0'
          el.style.transform = 'translateY(20px)'
          el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
          observer.observe(el)
        }
      })
    }
  }
}
</script>
