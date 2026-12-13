// js/main.js

// ==========================================
// БАЗОВАЯ ИНИЦИАЛИЗАЦИЯ И МЕНЮ
// ==========================================

// --- Бургер-меню ---
const burgerBtn = document.querySelector('.burger');
const siteNav = document.querySelector('.site-nav');

if (burgerBtn && siteNav) {
  burgerBtn.addEventListener('click', () => {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
    siteNav.classList.toggle('is-active');
  });
}

// --- Фикс фильтра при ресайзе (для мобилок) ---
const filterWrapper = document.querySelector('.filter-wrapper');
if (filterWrapper) {
  const checkFilterWidth = () => {
    if (window.innerWidth >= 1024) {
      filterWrapper.setAttribute('open', '');
    }
  };
  window.addEventListener('resize', checkFilterWidth);
  checkFilterWidth();
}

// ==========================================
// МОДАЛЬНОЕ ОКНО (ОТКРЫТИЕ/ЗАКРЫТИЕ)
// ==========================================

const orderDialog = document.getElementById('order-dialog');
const closeDialogButton = document.getElementById('close-order-dialog');

let lastFocusedElement = null;

// Функция возврата фокуса (A11y)
function restoreFocus() {
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

// Закрытие по кнопке
if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close();
  });
}

// Возврат фокуса при закрытии (крестиком или Esc)
if (orderDialog) {
  orderDialog.addEventListener('close', restoreFocus);
}

// Делегирование клика для кнопок "Заказать" на главной странице
// (В каталоге генерация и клик обрабатываются внутри catalog.js)
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-card__button[data-product]');
    // Если мы на странице каталога, catalog.js уже повесил обработчик, избегаем двойного срабатывания
    if (btn && !document.getElementById('products-container')) {
        lastFocusedElement = btn;
        const productName = btn.dataset.product;
        const selectedProductInput = document.getElementById('selected-product');
        
        if (selectedProductInput) selectedProductInput.value = productName;
        if (orderDialog) orderDialog.showModal();
    }
});