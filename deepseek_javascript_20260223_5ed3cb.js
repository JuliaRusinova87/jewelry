// index.js - Валидация контактной формы и плавный скролл

// Функция для включения пользовательской валидации Bootstrap
(function () {
    'use strict'

    // Ждем полной загрузки DOM
    document.addEventListener('DOMContentLoaded', function() {
        
        // ==== Валидация формы в реальном времени ====
        const form = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');

        // Вспомогательная функция для показа ошибки
        function showError(input, message) {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
            const feedback = input.nextElementSibling; // .invalid-feedback
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = message || 'Пожалуйста, заполните это поле';
            }
        }

        function showSuccess(input) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        }

        // Валидация имени
        if (nameInput) {
            nameInput.addEventListener('input', function() {
                if (this.value.trim().length < 2) {
                    showError(this, 'Имя должно содержать минимум 2 буквы');
                } else {
                    showSuccess(this);
                }
            });
        }

        // Валидация email
        if (emailInput) {
            emailInput.addEventListener('input', function() {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(this.value.trim())) {
                    showError(this, 'Введите корректный email, например: name@domain.ru');
                } else {
                    showSuccess(this);
                }
            });
        }

        // Валидация телефона (необязательное поле, но если введен - проверяем формат)
        if (phoneInput) {
            phoneInput.addEventListener('input', function() {
                const value = this.value.trim();
                if (value === '') {
                    // Пустое поле - ок, убираем все классы валидации
                    this.classList.remove('is-invalid', 'is-valid');
                } else {
                    // Простая проверка: хотя бы 10 цифр
                    const digits = value.replace(/\D/g, '');
                    if (digits.length < 10) {
                        showError(this, 'Введите номер с кодом, минимум 10 цифр');
                    } else {
                        showSuccess(this);
                    }
                }
            });
        }

        // Валидация сообщения
        if (messageInput) {
            messageInput.addEventListener('input', function() {
                if (this.value.trim().length < 5) {
                    showError(this, 'Напишите хотя бы 5 символов');
                } else {
                    showSuccess(this);
                }
            });
        }

        // ==== Отправка формы (с имитацией успеха) ====
        if (form) {
            form.addEventListener('submit', function(event) {
                event.preventDefault(); // Отменяем реальную отправку
                
                // Проверяем все обязательные поля перед "отправкой"
                let isValid = true;

                // Имя
                if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
                    showError(nameInput, 'Пожалуйста, введите имя');
                    isValid = false;
                } else {
                    showSuccess(nameInput);
                }

                // Email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value.trim())) {
                    showError(emailInput, 'Введите корректный email');
                    isValid = false;
                } else {
                    showSuccess(emailInput);
                }

                // Сообщение
                if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
                    showError(messageInput, 'Напишите сообщение');
                    isValid = false;
                } else {
                    showSuccess(messageInput);
                }

                // Телефон необязателен

                if (isValid) {
                    // Имитация успешной отправки
                    alert('Спасибо! Ваше сообщение отправлено (демо-режим). Ольга свяжется с вами в ближайшее время.');
                    form.reset(); // Очищаем форму
                    // Убираем классы валидации
                    [nameInput, emailInput, phoneInput, messageInput].forEach(input => {
                        if (input) {
                            input.classList.remove('is-valid', 'is-invalid');
                        }
                    });
                } else {
                    alert('Пожалуйста, исправьте ошибки в форме');
                }
            });
        }

        // ==== Плавный скролл к якорям (для навбара) ====
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1); // убираем #
                    if (targetId) {
                        const targetElement = document.getElementById(targetId);
                        if (targetElement) {
                            targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                            
                            // Закрываем меню на мобильных после клика
                            const navbarCollapse = document.querySelector('.navbar-collapse');
                            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                                // Используем Bootstrap Collapse API
                                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                                    toggle: false
                                });
                                bsCollapse.hide();
                            }
                        }
                    }
                }
            });
        });

    }); // конец DOMContentLoaded

})();