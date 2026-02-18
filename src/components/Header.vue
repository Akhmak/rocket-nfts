<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="project-title">Projeto</div>
        
        <div class="logo">
          <span class="logo-rocket">Rocket</span>
          <span class="logo-nfts">NFTs</span>
        </div>
        
        <nav class="nav">
          <a href="#buy" class="nav-link" @click.prevent="scrollTo('#buy')">Comprar NFT</a>
          <a href="#about" class="nav-link" @click.prevent="scrollTo('#about')">Sobre</a>
          <a href="#faq" class="nav-link" @click.prevent="scrollTo('#faq')">FAQ</a>
        </nav>
        
        <button class="btn-connect" @click="connectWallet">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2.5 5H17.5V15H2.5V5Z" stroke="currentColor" stroke-width="1.5"/>
            <path d="M5 2.5V5M15 2.5V5" stroke="currentColor" stroke-width="1.5"/>
          </svg>
          Conectar carteira
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  methods: {
    scrollTo(selector) {
      const target = document.querySelector(selector)
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    },
    connectWallet() {
      alert('Funcionalidade de conexão de carteira será implementada em breve!')
    }
  }
}
</script>
