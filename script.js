document.addEventListener('DOMContentLoaded', function() {
    // Установка текущего года в футере
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Получаем элементы формы
    const registrationForm = document.getElementById('registrationForm');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const militaryStatus = document.getElementById('militaryStatus');
    const agreeTerms = document.getElementById('agreeTerms');
    const successMessage = document.getElementById('successMessage');
    
    // Функция показа ошибки
    function showError(input, errorId, message) {
        input.classList.add('error');
        input.classList.remove('success');
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    // Функция показа успеха
    function showSuccess(input) {
        input.classList.remove('error');
        input.classList.add('success');
        const errorElement = document.querySelector(`#${input.id}Error`);
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
    
    // Функция валидации email
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Функция валидации формы
    function validateForm() {
        let isValid = true;
        
        // Сброс предыдущих ошибок
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });
        
        // Валидация имени
        if (!firstName.value.trim()) {
            showError(firstName, 'firstNameError', 'Пожалуйста, введите ваше имя');
            isValid = false;
        } else {
            showSuccess(firstName);
        }
        
        // Валидация фамилии
        if (!lastName.value.trim()) {
            showError(lastName, 'lastNameError', 'Пожалуйста, введите вашу фамилию');
            isValid = false;
        } else {
            showSuccess(lastName);
        }
        
        // Валидация email
        if (!email.value.trim()) {
            showError(email, 'emailError', 'Пожалуйста, введите ваш email');
            isValid = false;
        } else if (!validateEmail(email.value)) {
            showError(email, 'emailError', 'Пожалуйста, введите корректный email');
            isValid = false;
        } else {
            showSuccess(email);
        }
        
        // Валидация статуса военной службы
        if (!militaryStatus.value) {
            showError(militaryStatus, 'statusError', 'Пожалуйста, выберите категорию');
            isValid = false;
        } else {
            showSuccess(militaryStatus);
        }
        
        // Валидация пароля
        if (!password.value) {
            showError(password, 'passwordError', 'Пожалуйста, введите пароль');
            isValid = false;
        } else if (password.value.length < 8) {
            showError(password, 'passwordError', 'Пароль должен содержать минимум 8 символов');
            isValid = false;
        } else {
            showSuccess(password);
        }
        
        // Валидация подтверждения пароля
        if (!confirmPassword.value) {
            showError(confirmPassword, 'confirmPasswordError', 'Пожалуйста, подтвердите пароль');
            isValid = false;
        } else if (confirmPassword.value !== password.value) {
            showError(confirmPassword, 'confirmPasswordError', 'Пароли не совпадают');
            isValid = false;
        } else {
            showSuccess(confirmPassword);
        }
        
        // Валидация согласия с условиями
        if (!agreeTerms.checked) {
            document.getElementById('termsError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('termsError').style.display = 'none';
        }
        
        return isValid;
    }
    
    // Обработчик отправки формы
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isValid = validateForm();
        
        if (isValid) {
            // Показываем сообщение об успехе
            successMessage.style.display = 'block';
            
            // Скрываем сообщение через 5 секунд
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
            
            // В реальном приложении здесь был бы код отправки данных на сервер
            console.log('Данные формы для отправки:', {
                firstName: firstName.value,
                lastName: lastName.value,
                email: email.value,
                phone: document.getElementById('phone').value,
                militaryStatus: militaryStatus.value,
                password: password.value // В реальном приложении пароль нужно хешировать
            });
            
            // Сбрасываем форму
            registrationForm.reset();
            
            // Сбрасываем стили валидации
            document.querySelectorAll('.form-control').forEach(input => {
                input.classList.remove('error', 'success');
            });
            
            // Прокрутка к сообщению об успехе
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Показываем уведомление (опционально)
            alert('Регистрация успешно завершена! Добро пожаловать на Военный Портал.');
        }
    });
    
    // Реал-тайм валидация для подтверждения пароля
    confirmPassword.addEventListener('input', function() {
        if (this.value !== password.value) {
            showError(this, 'confirmPasswordError', 'Пароли не совпадают');
        } else if (password.value.length >= 8) {
            showSuccess(this);
        }
    });
    
    // Реал-тайм валидация для пароля
    password.addEventListener('input', function() {
        if (this.value.length < 8 && this.value.length > 0) {
            showError(this, 'passwordError', 'Пароль должен содержать минимум 8 символов');
        } else if (this.value.length >= 8) {
            showSuccess(this);
            
            // Также обновляем валидацию подтверждения пароля
            if (confirmPassword.value === this.value && confirmPassword.value.length > 0) {
                showSuccess(confirmPassword);
                document.getElementById('confirmPasswordError').style.display = 'none';
            }
        }
    });
    
    // Валидация других полей при потере фокуса
    const formInputs = [firstName, lastName, email, militaryStatus];
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && this.value.trim() === '') {
                if (this.id === 'email' && this.value.trim() !== '') {
                    // Для email дополнительная проверка
                    if (!validateEmail(this.value)) {
                        this.classList.add('error');
                        this.classList.remove('success');
                    }
                } else {
                    this.classList.add('error');
                    this.classList.remove('success');
                }
            } else {
                if (this.id === 'email' && this.value.trim() !== '') {
                    if (!validateEmail(this.value)) {
                        this.classList.add('error');
                        this.classList.remove('success');
                    } else {
                        this.classList.remove('error');
                        this.classList.add('success');
                    }
                } else {
                    this.classList.remove('error');
                    this.classList.add('success');
                }
            }
        });
    });
    
    // Валидация при вводе в реальном времени для email
    email.addEventListener('input', function() {
        if (this.value.trim() && !validateEmail(this.value)) {
            this.classList.add('error');
            this.classList.remove('success');
        } else if (validateEmail(this.value)) {
            this.classList.remove('error');
            this.classList.add('success');
            document.getElementById('emailError').style.display = 'none';
        }
    });
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});