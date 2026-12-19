// Каталог категорий и позиций меню пиццерии «Флоренция»
export const CATEGORIES = [
  { id: 'all', name: 'Все', slug: 'all', sort_order: 0 },
  { id: 'pizza', name: 'Пицца', slug: 'pizza', sort_order: 1 },
  { id: 'snacks', name: 'Закуски', slug: 'snacks', sort_order: 2 },
  { id: 'drinks', name: 'Напитки', slug: 'drinks', sort_order: 3 },
  { id: 'sauces', name: 'Соусы', slug: 'sauces', sort_order: 4 }
];

export const MENU_ITEMS = [
  {
    id: 1,
    category_id: 'pizza',
    name: 'Маргарита',
    description: 'Томатный соус, сыр моцарелла, свежий базилик, оливковое масло',
    weight: 450,
    price: 590,
    in_stock: true,
    emoji: '🍕'
  },
  {
    id: 2,
    category_id: 'pizza',
    name: 'Пепперони',
    description: 'Томатный соус, сыр моцарелла, пикантная колбаса пепперони',
    weight: 480,
    price: 690,
    in_stock: true,
    emoji: '🍕'
  },
  {
    id: 3,
    category_id: 'pizza',
    name: 'Четыре сыра',
    description: 'Сливочный соус, моцарелла, чеддер, пармезан, дорблю',
    weight: 460,
    price: 750,
    in_stock: true,
    emoji: '🧀'
  },
  {
    id: 4,
    category_id: 'pizza',
    name: 'Дьябло',
    description: 'Острый томатный соус, пепперони, перец халапеньо, сыр моцарелла',
    weight: 490,
    price: 720,
    in_stock: false,
    emoji: '🌶️'
  },
  {
    id: 5,
    category_id: 'snacks',
    name: 'Картофель по-деревенски',
    description: 'Запечённые дольки картофеля с чесноком и прованскими травами',
    weight: 220,
    price: 250,
    in_stock: true,
    emoji: '🍟'
  },
  {
    id: 6,
    category_id: 'snacks',
    name: 'Сырные палочки',
    description: 'Хрустящая панировка, тянущаяся моцарелла внутри, 6 шт.',
    weight: 180,
    price: 340,
    in_stock: true,
    emoji: '🥖'
  },
  {
    id: 7,
    category_id: 'drinks',
    name: 'Кола 0,5 л',
    description: 'Охлаждённый газированный напиток',
    weight: 500,
    price: 160,
    in_stock: true,
    emoji: '🥤'
  },
  {
    id: 8,
    category_id: 'drinks',
    name: 'Морс клюквенный 0,5 л',
    description: 'Домашний морс из северной клюквы',
    weight: 500,
    price: 190,
    in_stock: true,
    emoji: '🧃'
  },
  {
    id: 9,
    category_id: 'sauces',
    name: 'Соус сырный',
    description: 'Нежный сырный соус к бортикам пиццы и закускам',
    weight: 30,
    price: 60,
    in_stock: true,
    emoji: '🥣'
  },
  {
    id: 10,
    category_id: 'sauces',
    name: 'Соус чесночный',
    description: 'Фирменный сливочно-чесночный соус с зеленью',
    weight: 30,
    price: 60,
    in_stock: true,
    emoji: '🥣'
  }
];
