// Модуль catalog: фильтрация по категориям, живой поиск и отрисовка карточек (F-01..F-03)
import { CATEGORIES, MENU_ITEMS } from './data.js';
import { formatPrice } from '../ui/ui.js';

export function filterMenuItems(items, { category = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category_id === category;
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}

export function getMenuItemById(id) {
  return MENU_ITEMS.find((item) => item.id === Number(id)) || null;
}

export function initCatalog({ tabsContainer, searchInput, gridContainer, onAdd }) {
  const state = { category: 'all', query: '' };

  function renderTabs() {
    tabsContainer.innerHTML = CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="tab ${cat.id === state.category ? 'tab--active' : ''}"
          data-category="${cat.id}"
        >
          ${cat.name}
        </button>
      `
    ).join('');
  }

  function renderCards() {
    const list = filterMenuItems(MENU_ITEMS, state);
    if (!list.length) {
      gridContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          По запросу ничего не найдено. Попробуйте другую категорию или слово.
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = list
      .map(
        (item) => `
          <article class="card ${item.in_stock ? '' : 'card--out'}">
            <div>
              <div class="card__thumb" aria-hidden="true">
                ${item.emoji}
                ${item.in_stock ? '' : '<span class="badge">Стоп-лист</span>'}
              </div>
              <h3 class="card__title">${item.name}</h3>
              <p class="card__desc">${item.description}</p>
              <div class="card__meta">${item.weight} ${item.category_id === 'drinks' ? 'мл' : 'г'}</div>
            </div>
            <div class="card__footer">
              <span class="price">${formatPrice(item.price)}</span>
              <button
                type="button"
                class="btn btn--primary btn--sm"
                data-add-id="${item.id}"
                ${item.in_stock ? '' : 'disabled'}
              >
                ${item.in_stock ? 'В корзину' : 'Нет в наличии'}
              </button>
            </div>
          </article>
        `
      )
      .join('');
  }

  tabsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    renderTabs();
    renderCards();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderCards();
  });

  gridContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-add-id]');
    if (!btn || btn.disabled) return;
    const item = getMenuItemById(btn.dataset.addId);
    if (item && typeof onAdd === 'function') {
      onAdd(item);
    }
  });

  renderTabs();
  renderCards();
}
