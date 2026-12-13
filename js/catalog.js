// js/catalog.js

document.addEventListener('DOMContentLoaded', () => {
  const productsContainer = document.getElementById('products-container');
  const searchInput = document.getElementById('catalog-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-filter');
  const foundCountElement = document.getElementById('found-count');
  const emptyStateElement = document.getElementById('empty-state');

  if (!productsContainer) return; 

  const catalogState = {
    query: '',
    category: 'all',
    sort: 'default'
  };

  function renderProducts(productsToRender) {
    while (productsContainer.firstChild) {
      productsContainer.removeChild(productsContainer.firstChild);
    }

    if (foundCountElement) {
      foundCountElement.textContent = `Найдено товаров: ${productsToRender.length}`;
    }

    if (emptyStateElement) {
      emptyStateElement.style.display = productsToRender.length === 0 ? 'block' : 'none';
    }

    productsToRender.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';
      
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
      link.textContent = product.title; 
      title.appendChild(link);
      card.appendChild(title);

      // Описание
      const desc = document.createElement('p');
      desc.className = 'product-card__description';
      desc.textContent = `Рейтинг: ${product.rating} ⭐.`;
      card.appendChild(desc);

      // Цена
      const price = document.createElement('p');
      price.className = 'product-card__price';
      price.textContent = `Цена: ${product.price} руб.`;
      card.appendChild(price);

      // Контейнер для кнопок (В РЯД)
      const btnContainer = document.createElement('div');
      btnContainer.className = 'product-card__actions';
      btnContainer.style.display = 'flex';
      btnContainer.style.flexDirection = 'row'; // Изменено на ROW
      btnContainer.style.gap = '10px';
      btnContainer.style.marginTop = 'auto';
      btnContainer.style.width = '100%';

      // Кнопка "В корзину" (ОРАНЖЕВАЯ)
      const btnCart = document.createElement('button');
      btnCart.className = 'button add-to-cart-btn';
      btnCart.type = 'button';
      btnCart.dataset.id = product.id;
      btnCart.textContent = 'В корзину';
      btnCart.style.backgroundColor = '#ff8c00'; // Оранжевый цвет
      btnCart.style.color = 'white';
      btnCart.style.flex = '1'; // Одинаковый размер
      btnCart.style.padding = '10px 5px';
      btnCart.style.fontSize = '14px';

      // Кнопка "Заказать"
      const btnOrder = document.createElement('button');
      btnOrder.className = 'button product-card__button';
      btnOrder.type = 'button';
      btnOrder.dataset.product = product.title;
      btnOrder.textContent = 'Заказать';
      btnOrder.style.flex = '1'; // Одинаковый размер
      btnOrder.style.padding = '10px 5px';
      btnOrder.style.fontSize = '14px';
      
      btnOrder.addEventListener('click', () => {
        const dialog = document.getElementById('order-dialog');
        const input = document.getElementById('selected-product');
        if (dialog && input) {
          input.value = product.title;
          dialog.showModal();
        }
      });

      btnContainer.appendChild(btnCart);
      btnContainer.appendChild(btnOrder);
      card.appendChild(btnContainer);

      productsContainer.appendChild(card);
    });
  }

  function applyFilters() {
    let filtered = [...products];

    if (catalogState.query) {
      const q = catalogState.query.toLowerCase().trim();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q));
    }

    if (catalogState.category !== 'all') {
      filtered = filtered.filter(p => p.category === catalogState.category);
    }

    if (catalogState.sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (catalogState.sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (catalogState.sort === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderProducts(filtered);
  }

  if (searchInput) searchInput.addEventListener('input', (e) => { catalogState.query = e.target.value; applyFilters(); });
  if (categorySelect) categorySelect.addEventListener('change', (e) => { catalogState.category = e.target.value; applyFilters(); });
  if (sortSelect) sortSelect.addEventListener('change', (e) => { catalogState.sort = e.target.value; applyFilters(); });

  applyFilters();
});