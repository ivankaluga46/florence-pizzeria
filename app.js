// Точка входа: связывает модули ui, catalog, cart и checkout
import { renderWorkHoursBanner, showToast } from './ui/ui.js';
import { initCatalog } from './catalog/catalog.js';
import { CartStore, renderCart } from './cart/cart.js';
import { initCheckout } from './checkout/checkout.js';

renderWorkHoursBanner(document.getElementById('work-banner'));

const cartStore = new CartStore();
const listEl = document.getElementById('cart-list');
const summaryEl = document.getElementById('cart-summary');
const badgeEl = document.getElementById('cart-badge');
const clearBtn = document.getElementById('clear-cart-btn');
const submitBtn = document.getElementById('submit-order-btn');

const updateCartUI = (state) => {
  renderCart({ listEl, summaryEl, badgeEl, clearBtn, submitBtn, state });
};

cartStore.onChange(updateCartUI);
updateCartUI(cartStore.getState());

initCatalog({
  tabsContainer: document.getElementById('category-tabs'),
  searchInput: document.getElementById('search-input'),
  gridContainer: document.getElementById('menu-grid'),
  onAdd: (item) => {
    cartStore.addItem(item);
    showToast(`Добавлено: ${item.name}`, 'success');
  }
});

listEl.addEventListener('click', (event) => {
  const qtyBtn = event.target.closest('[data-qty]');
  if (qtyBtn) {
    cartStore.changeQty(qtyBtn.dataset.id, Number(qtyBtn.dataset.qty));
    return;
  }
  const removeBtn = event.target.closest('[data-remove]');
  if (removeBtn) {
    cartStore.removeItem(removeBtn.dataset.remove);
  }
});

clearBtn.addEventListener('click', () => {
  cartStore.clear();
  showToast('Корзина очищена', 'success');
});

initCheckout({
  form: document.getElementById('order-form'),
  resultBox: document.getElementById('order-result'),
  cartStore,
  onSuccess: (order) => {
    showToast(`Заказ №${order.order_number} оформлен`, 'success');
  }
});
