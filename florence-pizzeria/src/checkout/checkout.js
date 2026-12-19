// Модуль checkout: валидация формы, генерация номера заказа и сохранение заявки (F-07..F-08)
import { STORAGE_KEYS } from '../ui/config.js';
import { formatPrice } from '../ui/ui.js';

export function validateOrderForm({ name, phone, address }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = 'Введите имя (не короче 2 символов)';
  }
  const digits = (phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) {
    errors.phone = 'Укажите корректный номер телефона';
  }
  if (!address || address.trim().length < 6) {
    errors.address = 'Укажите улицу, дом и квартиру';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function nextOrderNumber(storage = window.localStorage) {
  try {
    const prev = Number(storage.getItem(STORAGE_KEYS.lastOrderNumber) || 1041);
    const next = prev + 1;
    storage.setItem(STORAGE_KEYS.lastOrderNumber, String(next));
    return next;
  } catch {
    return 1042;
  }
}

export function saveOrder(order, storage = window.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEYS.orders);
    const orders = raw ? JSON.parse(raw) : [];
    orders.push(order);
    storage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  } catch {
    // игнорируем недоступность storage
  }
}

export function initCheckout({ form, resultBox, cartStore, onSuccess }) {
  const fields = {
    name: form.elements.name,
    phone: form.elements.phone,
    address: form.elements.address,
    comment: form.elements.comment
  };

  function clearErrors() {
    Object.keys(fields).forEach((key) => {
      if (fields[key]) fields[key].classList.remove('form-control--error');
      const errEl = form.querySelector(`[data-error="${key}"]`);
      if (errEl) errEl.textContent = '';
    });
  }

  function showErrors(errors) {
    Object.entries(errors).forEach(([key, msg]) => {
      if (fields[key]) fields[key].classList.add('form-control--error');
      const errEl = form.querySelector(`[data-error="${key}"]`);
      if (errEl) errEl.textContent = msg;
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const cartState = cartStore.getState();
    if (!cartState.items.length) {
      showErrors({ address: 'Добавьте хотя бы одно блюдо в корзину' });
      return;
    }

    const payload = {
      name: fields.name.value,
      phone: fields.phone.value,
      address: fields.address.value,
      payment: form.elements.payment.value,
      comment: fields.comment.value.trim()
    };

    const { isValid, errors } = validateOrderForm(payload);
    if (!isValid) {
      showErrors(errors);
      return;
    }

    const orderNumber = nextOrderNumber();
    const order = {
      order_number: orderNumber,
      customer_name: payload.name.trim(),
      phone: payload.phone.trim(),
      address: payload.address.trim(),
      payment_type: payload.payment,
      comment: payload.comment,
      items: cartState.items,
      delivery_fee: cartState.totals.deliveryFee,
      total: cartState.totals.total,
      created_at: new Date().toISOString()
    };

    saveOrder(order);
    cartStore.clear();
    form.reset();
    form.hidden = true;

    const paymentLabel = order.payment_type === 'card' ? 'Картой курьеру' : 'Наличные курьеру';
    resultBox.hidden = false;
    resultBox.innerHTML = `
      <h3>Заказ №${order.order_number} принят</h3>
      <p style="margin: 0 0 8px; font-size: 14px;">
        <strong>Получатель:</strong> ${order.customer_name}, ${order.phone}<br>
        <strong>Адрес:</strong> ${order.address}<br>
        <strong>Оплата:</strong> ${paymentLabel}<br>
        <strong>Итого к оплате:</strong> ${formatPrice(order.total)}
      </p>
      <p style="margin: 0 0 12px; font-size: 13px; color: #374151;">
        Ожидаемое время доставки: 40–60 минут.
      </p>
      <button type="button" class="btn btn--secondary btn--sm" id="new-order-btn">Оформить новый заказ</button>
    `;

    resultBox.querySelector('#new-order-btn').addEventListener('click', () => {
      resultBox.hidden = true;
      form.hidden = false;
    });

    if (typeof onSuccess === 'function') {
      onSuccess(order);
    }
  });
}
