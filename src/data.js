// Общий файл с «моковыми» данными для компонентов.
// Идея: компоненты импортируют массивы и рисуют карточки/цифры без запросов к API.
//
// Поля в `popularNFTs`:
// - `id`: уникальный идентификатор (используется в `:key`)
// - `name`: название NFT
// - `artist`: автор
// - `price`: цена в условной валюте проекта
// - `gradient`: CSS-градиент, которым закрашивается превью/заглушка изображения
export const popularNFTs = [
  {
    id: 1,
    name: 'Astrounauta 1',
    artist: 'Mayk Brito',
    price: '1.50 RKT',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 2,
    name: 'Astronauta 2',
    artist: 'Jakeliny Gracielly',
    price: '2.0 RKT',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 3,
    name: 'Astrounauta 3',
    artist: 'João Inácio (Biro)',
    price: '3.75 RKT',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 4,
    name: 'Astronauta 4',
    artist: 'Tamires Santos',
    price: '4.30 RKT',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  }
]

// Поля в `artists`:
// - `featured`: выделяем карточку «лучшего/рекомендуемого» художника через CSS-класс
// - `photos`: подпись-статистика (сколько работ/фото)
export const artists = [
  {
    id: 1,
    name: 'Mayk Brito',
    photos: '80 Fotografias',
    featured: false,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 2,
    name: 'Jakeliny G.',
    photos: '99 Fotografias',
    featured: true,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 3,
    name: 'João I. (Biro)',
    photos: '50 Fotografias',
    featured: false,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 4,
    name: 'Tamires Santos',
    photos: '43 Fotografias',
    featured: false,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    id: 5,
    name: 'Ana Silva',
    photos: '28 Fotografias',
    featured: false,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    id: 6,
    name: 'Diego F.',
    photos: '20 Fotografias',
    featured: false,
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
  }
]

// Небольшие «витринные» метрики: число + подпись (используется в секции Stats).
export const stats = [
  { number: '10K+', label: 'Artes' },
  { number: '200+', label: 'Vendas' },
  { number: '20', label: 'Artistas' }
]

// Наборы градиентов, которые используются как визуальные заглушки:
export const nftGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
]

export const avatarGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
]
