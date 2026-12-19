// Общие настройки предметной области пиццерии «Флоренция»
export const DELIVERY_RULES = {
  baseFee: 200,          // стоимость доставки при сумме ниже порога, ₽
  freeThreshold: 1200,   // порог бесплатной доставки, ₽
  minOrder: 500,         // минимальная сумма заказа, ₽
  workStartHour: 10,     // открытие, 10:00
  workEndHour: 23,       // закрытие, 23:00
  workHoursLabel: '10:00–23:00'
};

export const STORAGE_KEYS = {
  cart: 'florence_cart_v1',
  orders: 'florence_orders_v1',
  lastOrderNumber: 'florence_last_order_num_v1'
};
