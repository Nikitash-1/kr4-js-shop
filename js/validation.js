// js/validation.js

document.addEventListener('DOMContentLoaded', () => {
  // Ищем все формы с атрибутом novalidate (чтобы отключить стандартные попапы браузера)
  const forms = document.querySelectorAll('form[novalidate]');

  forms.forEach(form => {
    form.addEventListener('submit', (event) => {
      event.preventDefault(); // Отменяем перезагрузку страницы
      let isValid = true;

      // Очищаем старые сообщения об ошибках
      const existingErrors = form.querySelectorAll('.form-error');
      existingErrors.forEach(err => err.remove());

      // Находим все обязательные поля
      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

      inputs.forEach(input => {
        // Снимаем предыдущий статус невалидности
        input.removeAttribute('aria-invalid');

        // Проверка чекбоксов
        if (input.type === 'checkbox') {
          if (!input.checked) {
            isValid = false;
            showError(input, 'Необходимо согласие на обработку данных');
          }
          return;
        }

        // Проверка на пустоту
        if (!input.value.trim()) {
          isValid = false;
          showError(input, 'Пожалуйста, заполните это поле');
          return;
        }

        // Встроенная проверка браузера (email, tel)
        if (!input.checkValidity()) {
          isValid = false;
          if (input.type === 'email') {
            showError(input, 'Введите корректный e-mail');
          } else if (input.type === 'tel') {
            showError(input, 'Введите телефон в формате +7 (900) 000-00-00');
          } else {
            showError(input, 'Некорректное значение');
          }
        }
      });

      // Если форма прошла проверку
      if (isValid) {
        const successMsg = document.getElementById('success-message');
        if (successMsg) {
          successMsg.hidden = false;
          successMsg.focus();
        }
        
        form.reset(); // Очищаем поля
        
        const dialog = form.closest('dialog');
        if (dialog) {
          dialog.close(); // Закрываем модалку, если форма была в ней
        }
      }
    });
  });

  // Функция создания и вывода ошибки через textContent
  function showError(input, message) {
    const errorSpan = document.createElement('span');
    errorSpan.className = 'form-error';
    
    // Инлайн-стили для красного текста ошибки
    errorSpan.style.color = '#b00020';
    errorSpan.style.fontSize = '14px';
    errorSpan.style.display = 'block';
    errorSpan.style.marginTop = '4px';
    errorSpan.setAttribute('role', 'alert');
    
    // БЕЗОПАСНЫЙ ВЫВОД ТЕКСТА
    errorSpan.textContent = message;

    // Вставляем ошибку после поля или после label (если это чекбокс)
    if (input.type === 'checkbox') {
      input.closest('label').insertAdjacentElement('afterend', errorSpan);
    } else {
      input.insertAdjacentElement('afterend', errorSpan);
    }

    // Добавляем атрибуты для доступности (A11y)
    if (!input.id) {
      input.id = 'input-' + Math.random().toString(36).substr(2, 9);
    }
    errorSpan.id = input.id + '-error';
    input.setAttribute('aria-describedby', errorSpan.id);
    input.setAttribute('aria-invalid', 'true');
  }
});