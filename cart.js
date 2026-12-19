// Модуль cart: управление корзиной, расчёт доставки и localStorage (F-04..F-06)
import { DELIVERY_RULES, STORAGE_KEYS } from '../ui/config.js';
import { formatPrice } from '../ui/ui.js';

export function calculateTotals(items, rules = DELIVERY_RULES) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  if (subtotal === 0) {
    return { count: 0, subtotal: 0, deliveryFee: 0, total: 0, toFreeDelivery: rules.freeThreshold };
  }
  const deliveryFee = subtotal >= rules.freeThreshold ? 0 : rules.baseFee;
  const toFreeDelivery = Math.max(0, rules.freeThreshold - subtotal);
  return {
    count,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    toFreeDelivery
  };
}

export class CartStore {
  constructor(storage = window.localStorage) {
    this.storage = storage;
    this.items = this.load();
    this.listeners = [];
  }

  load() {
    try {
      const raw = this.storage.getItem(STORAGE_KEYS.cart);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  save() {
    try {
      this.storage.setItem(STORAGE_KEYS.cart, JSON.stringify(this.items));
    } catch {
      // игнорируем квоту/недоступность storage
    }
  }

  onChange(callback) {
    this.listeners.push(callback);
  }

  emit() {
    this.save();
    const snapshot = this.getState();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  getState() {
    return {
      items: [...this.items],
      totals: calculateTotals(this.items)
    };
  }

  addItem(menuItem) {
    const existing = this.items.find((i) => i.id === menuItem.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        qty: 1
      });
    }
    this.emit();
  }

  changeQty(itemId, delta) {
    const idx = this.items.findIndex((i) => i.id === Number(itemId));
    if (idx === -1) return;
    this.items[idx].qty += delta;
    if (this.items[idx].qty <= 0) {
      this.items.splice(idx, 1);
    }
    this.emit();
  }

  removeItem(itemId) {
    this.items = this.items.filter((i) => i.id !== Number(itemId));
    this.emit();
  }

  clear() {
    this.items = [];
    this.emit();
  }
}

export function renderCart({ listEl, summaryEl, badgeEl, clearBtn, submitBtn, state }) {
  const { items, totals } = state;

  if (badgeEl) {
    badgeEl.textContent = totals.count;
  }
  if (clearBtn) {
    clearBtn.disabled = items.length === 0;
  }
  if (submitBtn) {
    submitBtn.disabled = items.length === 0;
  }

  if (!items.length) {
    listEl.innerHTML = '<div class="empty-state">Корзина пуста. Добавьте блюда из меню.</div>';
    summaryEl.innerHTML = '';
    return;
  }

  listEl.innerHTML = items
    .map(
      (item) => `
        <div class="cart-item">
          <div>
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__price">${formatPrice(item.price)} × ${item.qty} = ${formatPrice(item.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="-1" data-id="${item.id}" aria-label="Уменьшить">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty="1" data-id="${item.id}" aria-label="Увеличить">+</button>
            <button type="button" class="qty-btn" data-remove="${item.id}" aria-label="Удалить" title="Удалить">✕</button>
          </div>
        </div>
      `
    )
    .join('');

  summaryEl.innerHTML = `
    <div class="cart-summary__row">
      <span>Блюда (${totals.count})</span>
      <span>${formatPrice(totals.subtotal)}</span>
    </div>
    <div class="cart-summary__row">
      <span>Доставка</span>
      <span>${totals.deliveryFee === 0 ? 'Бесплатно' : formatPrice(totals.deliveryFee)}</span>
    </div>
    <div class="cart-summary__row cart-summary__total">
      <span>Итого</span>
      <span>${formatPrice(totals.total)}</span>
    </div>
    ${
      totals.toFreeDelivery > 0
        ? `<div class="delivery-hint">До бесплатной доставки добавьте ещё ${formatPrice(totals.toFreeDelivery)}</div>`
        : `<div class="delivery-hint" style="color: var(--color-success);">Ура! Доставка бесплатная</div>`
    }
  `;
}
