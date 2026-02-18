<template>
  <section class="stats">
    <div class="container">
      <div class="stats-content">
        <div class="stats-list">
          <div 
            v-for="stat in stats" 
            :key="stat.label"
            class="stat-item"
            ref="statItems"
          >
            <span class="stat-number">{{ stat.number }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
        
        <div class="stats-text">
          <div class="text-column">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Congue malesuada amet pretium lacus. Id potenti diam et cras odio viverra. Amet, velit ut hac sit.</p>
            <p>Enim ultricies mauris mattis nunc semper. Lorem ipsum dolor sit amet.</p>
          </div>
          <div class="text-column">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Congue malesuada amet pretium lacus. Id potenti diam et cras odio viverra. Amet, velit ut hac sit.</p>
            <p>Enim ultricies mauris mattis nunc semper. Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
        
        <div class="stats-image">
          <div class="large-image"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { stats } from '../data.js'

export default {
  name: 'Stats',
  data() {
    return {
      stats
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

      this.$refs.statItems?.forEach(el => {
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
