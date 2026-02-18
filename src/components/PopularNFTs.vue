<template>
  <section class="popular" id="buy">
    <div class="container">
      <h2 class="section-title">
        Populares da <span class="highlight">semana</span>
      </h2>
      
      <div class="nft-list">
        <div 
          v-for="nft in popularNFTs" 
          :key="nft.id"
          class="nft-item"
          ref="nftItems"
        >
          <div class="nft-thumbnail" :style="{ background: nft.gradient }"></div>
          <div class="nft-info">
            <h3 class="nft-name">
              {{ nft.name }}
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="2"/>
              </svg>
            </h3>
            <p class="nft-artist">{{ nft.artist }}</p>
            <p class="nft-price">{{ nft.price }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { popularNFTs } from '../data.js'

export default {
  name: 'PopularNFTs',
  data() {
    return {
      popularNFTs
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

      this.$refs.nftItems?.forEach(el => {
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
