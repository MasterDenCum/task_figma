// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Проверяем, зарегистрирован ли пользователь
    checkRegistrationStatus();
    
    // Настройка обработчиков событий
    setupEventListeners();
    
    // Настройка плавной прокрутки для навигации
    setupSmoothScrolling();
    
    // Настройка анимации расписания
    setupScheduleLayout();
});

// Проверка статуса регистрации
function checkRegistrationStatus() {
    const user = JSON.parse(localStorage.getItem('zveriUser'));
    const userStatus = document.getElementById('userStatus');
    const mobileUserStatus = document.getElementById('mobileUserStatus');
    const scheduleNotice = document.getElementById('scheduleNotice');
    const scheduleContent = document.getElementById('scheduleContent');
    
    if (user) {
        // Пользователь зарегистрирован
        const userName = user.fullName.split(' ')[0];
        userStatus.textContent = userName;
        userStatus.style.color = '#ff4500';
        
        // Обновляем статус в мобильном меню
        if (mobileUserStatus) {
            const spanElement = mobileUserStatus.querySelector('span');
            if (spanElement) {
                spanElement.textContent = userName;
            } else {
                mobileUserStatus.innerHTML = `<i class="fas fa-user"></i><span>${userName}</span>`;
            }
            mobileUserStatus.style.color = '#ff4500';
        }
        
        // Показываем полное расписание
        scheduleNotice.style.display = 'none';
        scheduleContent.style.display = 'block';
        
        // Заполняем данные в форме, если они есть
        if (document.getElementById('fullName')) {
            document.getElementById('fullName').value = user.fullName || '';
            document.getElementById('email').value = user.email || '';
            document.getElementById('phone').value = user.phone || '';
            document.getElementById('city').value = user.city || '';
        }
    } else {
        // Пользователь не зарегистрирован
        userStatus.textContent = 'Гость';
        userStatus.style.color = '#aaa';
        
        // Обновляем статус в мобильном меню
        if (mobileUserStatus) {
            const spanElement = mobileUserStatus.querySelector('span');
            if (spanElement) {
                spanElement.textContent = 'Гость';
            } else {
                mobileUserStatus.innerHTML = `<i class="fas fa-user"></i><span>Гость</span>`;
            }
            mobileUserStatus.style.color = '#aaa';
        }
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Обработчик формы регистрации
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // Обработчики кнопок бронирования концертов (обновлено для больших карточек)
    const bookingButtons = document.querySelectorAll('.btn-register-large');
    bookingButtons.forEach(button => {
        button.addEventListener('click', handleConcertBooking);
    });
    
    // Обработчики модального окна
    const closeModalBtn = document.getElementById('closeModalBtn');
    const closeModalSpan = document.querySelector('.close-modal');
    const modal = document.getElementById('bookingModal');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    if (closeModalSpan) {
        closeModalSpan.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Кнопка "Наверх"
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Показать/скрыть кнопку при прокрутке
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
    }
    
    // Бургер меню
    const burgerMenu = document.querySelector('.burger-menu');
    const mobileNavMenu = document.querySelector('.mobile-nav-menu');
    
    if (burgerMenu && mobileNavMenu) {
        burgerMenu.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNavMenu.classList.toggle('active');
            
            // Меняем иконку
            const icon = burgerMenu.querySelector('i');
            if (mobileNavMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Закрытие меню при клике вне его
        document.addEventListener('click', (e) => {
            if (mobileNavMenu.classList.contains('active') && 
                !mobileNavMenu.contains(e.target) && 
                !burgerMenu.contains(e.target)) {
                mobileNavMenu.classList.remove('active');
                const icon = burgerMenu.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Закрытие меню при клике на ссылку
        mobileNavMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNavMenu.classList.remove('active');
                const icon = burgerMenu.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Настройка плавной прокрутки
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"], .mobile-nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Настройка анимации расписания
function setupScheduleLayout() {
    const scheduleContent = document.getElementById('scheduleContent');
    const user = JSON.parse(localStorage.getItem('zveriUser'));
    
    if (user && scheduleContent) {
        scheduleContent.style.display = 'block';
        document.getElementById('scheduleNotice').style.display = 'none';
        
        // Анимация появления концертов
        const concertCards = document.querySelectorAll('.concert-card-large');
        concertCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 200 * index);
        });
    }
}

// Обработка отправки формы регистрации
function handleRegistrationSubmit(event) {
    event.preventDefault();
    
    // Получаем значения формы
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const city = document.getElementById('city').value;
    const concert = document.getElementById('concertSelect').value;
    const ticketCount = document.getElementById('ticketCount').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Простая валидация
    if (!fullName || !email || !phone || !city || !concert || !agreeTerms) {
        alert('Пожалуйста, заполните все обязательные поля (отмечены *)');
        return;
    }
    
    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Пожалуйста, введите корректный email адрес');
        return;
    }
    
    // Сохраняем данные пользователя
    const userData = {
        fullName,
        email,
        phone,
        city,
        concert,
        ticketCount,
        registrationDate: new Date().toLocaleString()
    };
    
    localStorage.setItem('zveriUser', JSON.stringify(userData));
    
    // Показываем сообщение об успехе
    showRegistrationSuccess(userData);
    
    // Показываем полное расписание
    document.getElementById('scheduleNotice').style.display = 'none';
    document.getElementById('scheduleContent').style.display = 'block';
    
    // Обновляем статус пользователя
    checkRegistrationStatus();
    
    // Запускаем анимацию расписания
    setTimeout(setupScheduleLayout, 300);
    
    // Прокручиваем к сообщению об успехе
    setTimeout(() => {
        document.getElementById('registrationSuccess').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Показ сообщения об успешной регистрации
function showRegistrationSuccess(userData) {
    const successMessage = document.getElementById('registrationSuccess');
    const registrationForm = document.getElementById('registrationForm');
    
    // Заполняем данные в сообщении
    document.getElementById('userName').textContent = userData.fullName;
    document.getElementById('userEmail').textContent = userData.email;
    document.getElementById('concertName').textContent = userData.concert;
    
    // Показываем сообщение, скрываем форму
    registrationForm.style.display = 'none';
    successMessage.style.display = 'block';
}

// Обработка бронирования концерта
function handleConcertBooking(event) {
    // Проверяем, зарегистрирован ли пользователь
    const user = JSON.parse(localStorage.getItem('zveriUser'));
    
    if (!user) {
        alert('Для бронирования билетов необходимо зарегистрироваться!');
        document.getElementById('registration').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    
    const concertName = event.target.getAttribute('data-concert');
    const modal = document.getElementById('bookingModal');
    const modalText = document.getElementById('modalText');
    
    // Обновляем текст модального окна
    modalText.textContent = `Вы успешно забронировали билеты на концерт: ${concertName}.`;
    
    // Показываем модальное окно
    modal.style.display = 'flex';
    
    // Сохраняем информацию о бронировании
    const bookingData = {
        concert: concertName,
        bookingDate: new Date().toLocaleString(),
        user: user.fullName,
        userEmail: user.email
    };
    
    // Сохраняем в localStorage (в реальном приложении здесь был бы запрос к серверу)
    let bookings = JSON.parse(localStorage.getItem('zveriBookings')) || [];
    bookings.push(bookingData);
    localStorage.setItem('zveriBookings', JSON.stringify(bookings));
}

// Дополнительная функция для отладки
function debugInfo() {
    console.log('Сайт концерта группы "Звери" загружен');
    console.log('Пользователь:', localStorage.getItem('zveriUser'));
    console.log('Бронирования:', localStorage.getItem('zveriBookings'));
}

// Экспорт функций для глобального доступа (если нужно)
window.debugInfo = debugInfo;