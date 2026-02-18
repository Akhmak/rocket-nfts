<template>
  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            Descubra a verdadeira arte digital e colecione diversas <span class="highlight">NFTS</span>
          </h1>
          <div class="hero-description">
            <p>Mercado digital para colecionáveis em criptos e tokens não fungível (NFT). Compre, venda e descubra ativos digitais exclusivos para você.</p>
          </div>
          
          <div class="artists-preview">
            <div class="artist-avatars">
              <div 
                v-for="(gradient, index) in avatarGradients" 
                :key="index"
                class="avatar"
                :style="{ background: gradient }"
              ></div>
            </div>
            <span class="artists-count">+10 Artistas selecionados</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="nft-grid">
            <div 
              v-for="(gradient, index) in nftGradients" 
              :key="index"
              class="nft-card"
            >
              <div class="nft-image" :style="{ background: gradient }"></div>
            </div>
          </div>
          
          <div class="explore-circle">
            <span>ARTE</span>
            <span>EXPLORE</span>
            <div class="circle-dot"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { nftGradients, avatarGradients } from '../data.js'

export default {
  name: 'Hero',
  data() {
    return {
      nftGradients,
      avatarGradients
    }
  }
}
</script>
