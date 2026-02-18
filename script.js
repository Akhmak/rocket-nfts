// --- ПЛАВНАЯ НАВИГАЦИЯ ПО ЯКОРНЫМ ССЫЛКАМ ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Отменяем стандартное мгновенное перемещение

        // Находим целевой элемент по ID из атрибута href
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Плавно прокручиваем страницу к найденному элементу
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// --- КНОПКА "ВВЕРХ" ---
const scrollTopBtn = document.getElementById('scrollTop');

// Отслеживаем событие прокрутки окна
window.addEventListener('scroll', () => {
    // Если страница прокручена вниз более чем на 300 пикселей
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible'); // Показываем кнопку
    } else {
        scrollTopBtn.classList.remove('visible'); // Скрываем кнопку
    }
});

// Плавный возврат в начало страницы при клике на кнопку
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// --- ОБРАБОТКА ФОРМЫ ПОДПИСКИ (NEWSLETTER) ---
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value;

        if (email) {
            
            alert('Спасибо за подписку! Вы будете получать новости на почту: ' + email);
            emailInput.value = '';
        }
    });
}

// --- АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ ПРОКРУТКЕ (REVEAL ON SCROLL) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Если элемент попал в область видимости
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Выбираем элементы, которые должны плавно появляться
document.querySelectorAll('.nft-item, .artist-card, .stat-item').forEach(el => {
    
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    

    observer.observe(el);
});

// --- КНОПКА ПОДКЛЮЧЕНИЯ КОШЕЛЬКА ---
const connectWalletBtn = document.querySelector('.btn-connect');
if (connectWalletBtn) {
    connectWalletBtn.addEventListener('click', () => {
    
        alert('Функционал подключения кошелька будет реализован в ближайшее время!');
    });
}