# Rocket NFTs - Vue.js Application

NFT Marketplace приложение, созданное на Vue.js 3.

## Структура проекта

```
rocket-nfts/
├── src/
│   ├── components/
│   │   ├── Header.vue
│   │   ├── Hero.vue
│   │   ├── Stats.vue
│   │   ├── PopularNFTs.vue
│   │   ├── Artists.vue
│   │   └── Footer.vue
│   ├── App.vue
│   ├── main.js
│   ├── data.js
│   └── style.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Установка зависимостей

```bash
npm install
```

## Запуск проекта в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:3000`

## Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут находиться в папке `dist/`.

## Предпросмотр продакшен сборки

```bash
npm run preview
```

## Технологии

- **Vue.js 3** - JavaScript фреймворк
- **Vite** - Сборщик и dev-сервер
- **CSS3** - Стилизация

## Компоненты

- **Header** - Шапка сайта с навигацией
- **Hero** - Главная секция с призывом к действию
- **Stats** - Секция статистики
- **PopularNFTs** - Популярные NFT недели
- **Artists** - Лучшие художники
- **Footer** - Подвал сайта с подпиской и ссылками

## Особенности

- ✅ Компонентная архитектура Vue.js
- ✅ Реактивность данных
- ✅ Плавная прокрутка
- ✅ Анимации появления элементов при скролле
- ✅ Адаптивный дизайн
- ✅ Темная тема
