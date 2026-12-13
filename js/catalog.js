// js/catalog.js

document.addEventListener('DOMContentLoaded', () => {
  const productsContainer = document.getElementById('products-container');
  const searchInput = document.getElementById('catalog-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-filter');
  const foundCountElement = document.getElementById('found-count');
  const emptyStateElement = document.getElementById('empty-state');

  // Если мы не на странице каталога, прекращаем выполнение
  if (!productsContainer) return; 

  // Состояние интерфейса (по методичке)
  const catalogState = {
    query: '',
    category: 'all',
    sort: 'default'
  };

  // Функция рендера карточек
  function renderProducts(productsToRender) {
    // Очищаем контейнер (безопасный способ удаления всех дочерних элементов)
    while (productsContainer.firstChild) {
      productsContainer.removeChild(productsContainer.firstChild);
    }

    // Обновляем счетчик найденных товаров
    if (foundCountElement) {
      foundCountElement.textContent = `Найдено товаров: ${productsToRender.length}`;
    }

    // Показываем или скрываем сообщение о пустом результате
    if (emptyStateElement) {
      emptyStateElement.style.display = productsToRender.length === 0 ? 'block' : 'none';
    }

    // Генерация карточек
    productsToRender.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.category = product.category;
      card.dataset.price = product.price;

      // Картинка
      const img = document.createElement('img');
      img.className = 'product-card__image';
      img.src = `images/seed${product.id}.jpg`;
      img.alt = `${product.title} — семена`;
      img.loading = 'lazy';
      card.appendChild(img);

      // Заголовок
      const title = document.createElement('h3');
      title.className = 'product-card__title';
      const link = document.createElement('a');
      link.className = 'product-card__link';
      link.href = 'product.html';
      // БЕЗОПАСНЫЙ ВЫВОД
      link.textContent = product.title; 
      title.appendChild(link);
      card.appendChild(title);

      // Описание
      const desc = document.createElement('p');
      desc.className = 'product-card__description';
      // БЕЗОПАСНЫЙ ВЫВОД
      desc.textContent = `Рейтинг: ${product.rating} ⭐.`; 
      card.appendChild(desc);

      // Цена
      const price = document.createElement('p');
      price.className = 'product-card__price';
      price.textContent = `Цена: ${product.price} руб.`;
      card.appendChild(price);

      // Кнопка "Заказать"
      const btn = document.createElement('button');
      btn.className = 'button product-card__button';
      btn.type = 'button';
      btn.dataset.product = product.title;
      btn.setAttribute('aria-label', `Заказать: ${product.title}`);
      btn.textContent = 'Заказать';
      
      // Обработчик для открытия модалки заказа
      btn.addEventListener('click', () => {
        const dialog = document.getElementById('order-dialog');
        const input = document.getElementById('selected-product');
        if (dialog && input) {
          input.value = product.title;
          dialog.showModal();
        }
      });

      card.appendChild(btn);
      productsContainer.appendChild(card);
    });
  }

  // Функция применения фильтров и сортировки
  function applyFilters() {
    let filtered = [...products];

    // 1. Поиск по названию
    if (catalogState.query) {
      const q = catalogState.query.toLowerCase().trim();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q));
    }

    // 2. Фильтрация по категории
    if (catalogState.category !== 'all') {
      filtered = filtered.filter(p => p.category === catalogState.category);
    }

    // 3. Сортировка
    if (catalogState.sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (catalogState.sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (catalogState.sort === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderProducts(filtered);
  }

  // Слушатели событий для элементов управления
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      catalogState.query = e.target.value;
      applyFilters();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (e) => {
      catalogState.category = e.target.value;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      catalogState.sort = e.target.value;
      applyFilters();
    });
  }

  // Первичный рендер при загрузке страницы
  applyFilters();
});