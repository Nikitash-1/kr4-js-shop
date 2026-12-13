// js/cart.js

// --- ФУНКЦИИ РАБОТЫ С LOCALSTORAGE ---

// Получаем корзину из localStorage или создаем пустой массив
function getCart() {
  const cart = localStorage.getItem('semenA_cart');
  try {
    return cart ? JSON.parse(cart) : [];
  } catch (e) {
    console.error('Ошибка при чтении корзины из localStorage', e);
    return [];
  }
}

// Сохраняем корзину в localStorage
function saveCart(cart) {
  localStorage.setItem('semenA_cart', JSON.stringify(cart));
  updateCartCount();
}

// Обновляем счетчик товаров в шапке сайта
function updateCartCount() {
  const countElement = document.getElementById('cart-count');
  if (countElement) {
    const cart = getCart();
    countElement.textContent = cart.length;
  }
}


// --- ДОБАВЛЕНИЕ В КОРЗИНУ (Делегирование событий) ---
// Слушаем клики по всей странице (чтобы работало и на index, и на catalog)
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add-to-cart-btn');
  if (!addBtn) return;

  const productId = Number(addBtn.dataset.id);
  const cart = getCart();
  
  // Добавляем ID товара в массив корзины
  cart.push(productId);
  saveCart(cart);

  // Визуальный отклик, что товар добавлен
  const originalText = addBtn.textContent;
  addBtn.textContent = 'Добавлено!';
  addBtn.style.backgroundColor = '#145026';
  
  setTimeout(() => {
    addBtn.textContent = originalText;
    addBtn.style.backgroundColor = '';
  }, 1000);
});


// --- ЛОГИКА ОТРИСОВКИ СТРАНИЦЫ КОРЗИНЫ (cart.html) ---
document.addEventListener('DOMContentLoaded', () => {
  const cartContainer = document.getElementById('cart-container');
  if (!cartContainer) return; // Если мы не на странице корзины, выходим

  const cartSummary = document.getElementById('cart-summary');
  const emptyMessage = document.getElementById('empty-cart-message');
  const totalPriceElement = document.getElementById('cart-total-price');
  const clearBtn = document.getElementById('clear-cart-btn');

  function renderCart() {
    // Очищаем контейнер
    cartContainer.textContent = '';
    
    const cartIds = getCart();

    // Если корзина пуста
    if (cartIds.length === 0) {
      if (cartSummary) cartSummary.style.display = 'none';
      if (emptyMessage) emptyMessage.style.display = 'block';
      return;
    }

    // Если есть товары
    if (cartSummary) cartSummary.style.display = 'block';
    if (emptyMessage) emptyMessage.style.display = 'none';

    // Превращаем массив ID в массив объектов товаров
    // (products берется из data.js, который подключен в HTML)
    const cartProducts = cartIds.map(id => products.find(p => p.id === id)).filter(Boolean);

    // Рендерим каждую позицию
    cartProducts.forEach((product, index) => {
      const item = document.createElement('div');
      // Инлайн-стили для быстрой верстки карточки в корзине
      item.style.display = 'flex';
      item.style.alignItems = 'center';
      item.style.justifyContent = 'space-between';
      item.style.padding = '15px';
      item.style.borderBottom = '1px solid var(--color-border)';
      item.style.background = '#fff';
      item.style.marginBottom = '10px';
      item.style.borderRadius = '8px';

      const info = document.createElement('div');
      
      const title = document.createElement('h3');
      title.textContent = product.title; // Безопасный вывод
      title.style.margin = '0 0 5px 0';
      title.style.fontSize = '1.1rem';
      
      const price = document.createElement('p');
      price.textContent = `${product.price} руб.`;
      price.style.margin = '0';
      price.style.color = 'var(--color-muted)';

      info.appendChild(title);
      info.appendChild(price);

      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Удалить';
      removeBtn.className = 'button';
      removeBtn.style.backgroundColor = 'var(--color-danger)';
      removeBtn.type = 'button';
      
      // Обработчик удаления конкретного товара
      removeBtn.addEventListener('click', () => {
        const currentCart = getCart();
        currentCart.splice(index, 1); // Удаляем один элемент по индексу
        saveCart(currentCart);
        renderCart(); // Перерисовываем корзину
      });

      item.appendChild(info);
      item.appendChild(removeBtn);
      cartContainer.appendChild(item);
    });

    // Считаем итоговую сумму через reduce (как требуется в методичке)
    const total = cartProducts.reduce((sum, product) => sum + product.price, 0);
    if (totalPriceElement) {
      totalPriceElement.textContent = total; // Безопасный вывод
    }
  }

  // Обработчик кнопки "Очистить корзину"
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      saveCart([]);
      renderCart();
    });
  }

  // Первичный рендер корзины при загрузке страницы
  renderCart();
});


// --- ИНИЦИАЛИЗАЦИЯ СЧЕТЧИКА ---
// Обновляем счетчик в шапке при загрузке любой страницы
document.addEventListener('DOMContentLoaded', updateCartCount);