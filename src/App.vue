<template>
  <div id="app">
    <!--
      Корневой шаблон страницы: просто собираем секции в нужном порядке.
      Каждая секция — отдельный Vue-компонент из папки `src/components/`.
    -->
    <Header />
    <Hero />
    <Stats />
    <PopularNFTs />
    <Artists />
    <Footer />
  </div>
</template>

<script>
// Корневой компонент приложения.
// Здесь нет бизнес-логики — только компоновка секций и подключение компонентов.
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import Stats from './components/Stats.vue'
import PopularNFTs from './components/PopularNFTs.vue'
import Artists from './components/Artists.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Hero,
    Stats,
    PopularNFTs,
    Artists,
    Footer
  }
}
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
