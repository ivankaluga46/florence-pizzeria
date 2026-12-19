// Модуль ui: уведомления, форматирование валюты и проверка рабочего времени
import { DELIVERY_RULES } from './config.js';

export function formatPrice(amount) {
  return `${new Intl.NumberFormat('ru-RU').format(Math.round(amount))} ₽`;
}

export function isWithinWorkHours(date = new Date()) {
  const hour = date.getHours();
  return hour >= DELIVERY_RULES.workStartHour && hour < DELIVERY_RULES.workEndHour;
}

export function renderWorkHoursBanner(container) {
  if (!container) return;
  if (!isWithinWorkHours()) {
    container.hidden = false;
    container.textContent = `Сейчас пиццерия закрыта (график работы: ${DELIVERY_RULES.workHoursLabel}). Вы можете собрать корзину, а заказ мы примем с ${DELIVERY_RULES.workStartHour}:00.`;
  } else {
    container.hidden = true;
  }
}

export function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast toast--${type} toast--visible`;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('toast--visible');
  }, 2600);
}
