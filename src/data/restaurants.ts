// Demo data. A real app would load this from a server; here it lives in the
// app so it works offline and during a presentation.

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
};

export type MenuSection = {
  title: string;
  items: MenuItem[];
};

export type Restaurant = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  categoryId: string;
  rating: number;
  /** Delivery time range in minutes: [from, to]. */
  deliveryMinutes: [number, number];
  deliveryFee: number;
  menu: MenuSection[];
};

export type Category = {
  id: string;
  label: string;
  emoji: string;
};

export const ALL_CATEGORY_ID = 'all';
export const FAVORITES_CATEGORY_ID = 'favorites';

export const CATEGORIES: Category[] = [
  { id: ALL_CATEGORY_ID, label: 'ყველა', emoji: '🍽️' },
  { id: FAVORITES_CATEGORY_ID, label: 'რჩეულები', emoji: '❤️' },
  { id: 'georgian', label: 'ქართული', emoji: '🥟' },
  { id: 'pizza', label: 'პიცა', emoji: '🍕' },
  { id: 'burger', label: 'ბურგერი', emoji: '🍔' },
  { id: 'sushi', label: 'სუში', emoji: '🍣' },
  { id: 'dessert', label: 'დესერტი', emoji: '🍰' },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'khinkali-house',
    name: 'ხინკლის სახლი',
    emoji: '🥟',
    color: '#FFE8D6',
    categoryId: 'georgian',
    rating: 4.8,
    deliveryMinutes: [25, 35],
    deliveryFee: 2.5,
    menu: [
      {
        title: 'ხინკალი',
        items: [
          { id: 'kh-1', name: 'ხინკალი ქალაქური', description: '5 ცალი, საქონლის და ღორის ხორცით', price: 7.5, emoji: '🥟' },
          { id: 'kh-2', name: 'ხინკალი სოკოთი', description: '5 ცალი, ტყის სოკოთი', price: 7, emoji: '🍄' },
          { id: 'kh-3', name: 'ხინკალი ყველით', description: '5 ცალი, იმერული ყველით', price: 8, emoji: '🧀' },
        ],
      },
      {
        title: 'სხვა კერძები',
        items: [
          { id: 'kh-4', name: 'მწვადი', description: 'ღორის ხორცი, ხახვი და ტყემალი', price: 14, emoji: '🍢' },
          { id: 'kh-5', name: 'ლობიანი', description: 'ცხელი, ახალი გამომცხვარი', price: 6.5, emoji: '🫘' },
        ],
      },
      {
        title: 'სასმელი',
        items: [{ id: 'kh-6', name: 'ლიმონათი', description: '0.5 ლ, მსხლის', price: 3, emoji: '🥤' }],
      },
    ],
  },
  {
    id: 'khachapuri-co',
    name: 'ხაჭაპური და კო',
    emoji: '🫓',
    color: '#FFF4C2',
    categoryId: 'georgian',
    rating: 4.7,
    deliveryMinutes: [20, 30],
    deliveryFee: 0,
    menu: [
      {
        title: 'ხაჭაპური',
        items: [
          { id: 'kc-1', name: 'აჭარული', description: 'კვერცხით და კარაქით', price: 13, emoji: '🍳' },
          { id: 'kc-2', name: 'იმერული', description: 'იმერული ყველით', price: 11, emoji: '🧀' },
          { id: 'kc-3', name: 'მეგრული', description: 'ორმაგი ყველით', price: 14, emoji: '🫓' },
        ],
      },
      {
        title: 'სასმელი',
        items: [
          { id: 'kc-4', name: 'ტარხუნა', description: '0.5 ლ', price: 3, emoji: '🥤' },
          { id: 'kc-5', name: 'ჩაი', description: 'შავი ან მწვანე', price: 2.5, emoji: '🍵' },
        ],
      },
    ],
  },
  {
    id: 'napoli-pizza',
    name: 'პიცერია ნაპოლი',
    emoji: '🍕',
    color: '#FFE0E0',
    categoryId: 'pizza',
    rating: 4.6,
    deliveryMinutes: [30, 40],
    deliveryFee: 3,
    menu: [
      {
        title: 'პიცა',
        items: [
          { id: 'np-1', name: 'მარგარიტა', description: 'პომიდვრის სოუსი, მოცარელა, ბაზილიკი', price: 15, emoji: '🍕' },
          { id: 'np-2', name: 'პეპერონი', description: 'ცხარე პეპერონი და მოცარელა', price: 18, emoji: '🌶️' },
          { id: 'np-3', name: 'სოკოს პიცა', description: 'შამპინიონი და ყველი', price: 16, emoji: '🍄' },
        ],
      },
      {
        title: 'სასმელი',
        items: [{ id: 'np-4', name: 'გაზიანი სასმელი', description: '0.5 ლ', price: 3, emoji: '🥤' }],
      },
    ],
  },
  {
    id: 'burger-bar',
    name: 'ბურგერ ბარი',
    emoji: '🍔',
    color: '#E8F1FF',
    categoryId: 'burger',
    rating: 4.5,
    deliveryMinutes: [20, 30],
    deliveryFee: 2,
    menu: [
      {
        title: 'ბურგერები',
        items: [
          { id: 'bb-1', name: 'კლასიკური ბურგერი', description: 'საქონლის ხორცი, სალათა, პომიდორი', price: 14, emoji: '🍔' },
          { id: 'bb-2', name: 'ჩიზბურგერი', description: 'ორმაგი ჩედარით', price: 15.5, emoji: '🧀' },
          { id: 'bb-3', name: 'ქათმის ბურგერი', description: 'შემწვარი ქათამი, სოუსი', price: 13, emoji: '🍗' },
        ],
      },
      {
        title: 'დამატებით',
        items: [
          { id: 'bb-4', name: 'კარტოფილი ფრი', description: 'დიდი პორცია', price: 5, emoji: '🍟' },
          { id: 'bb-5', name: 'ხახვის რგოლები', description: '8 ცალი', price: 5.5, emoji: '🧅' },
        ],
      },
    ],
  },
  {
    id: 'tokyo-sushi',
    name: 'სუში ტოკიო',
    emoji: '🍣',
    color: '#E3F7EC',
    categoryId: 'dessert',
    rating: 4.7,
    deliveryMinutes: [35, 45],
    deliveryFee: 4,
    menu: [
      {
        title: 'როლები',
        items: [
          { id: 'ts-1', name: 'კალიფორნია', description: '8 ცალი, კიბორჩხალა და ავოკადო', price: 18, emoji: '🍣' },
          { id: 'ts-2', name: 'ფილადელფია', description: '8 ცალი, ორაგული და ნაღების ყველი', price: 22, emoji: '🍣' },
          { id: 'ts-3', name: 'ტემპურა როლი', description: '8 ცალი, კრევეტით', price: 20, emoji: '🍤' },
        ],
      },
      {
        title: 'წვნიანი',
        items: [{ id: 'ts-4', name: 'მისო', description: 'ტოფუ და წყალმცენარე', price: 7, emoji: '🍜' }],
      },
    ],
  },
  {
    id: 'sweet-corner',
    name: 'ტკბილი კუთხე',
    emoji: '🍰',
    color: '#F6E6FF',
    categoryId: 'dessert',
    rating: 4.9,
    deliveryMinutes: [15, 25],
    deliveryFee: 1.5,
    menu: [
      {
        title: 'ტორტები',
        items: [
          { id: 'sc-1', name: 'ნაპოლეონი', description: 'ერთი ნაჭერი', price: 6.5, emoji: '🍰' },
          { id: 'sc-2', name: 'ჩიზქეიქი', description: 'მარწყვის სოუსით', price: 8, emoji: '🍰' },
        ],
      },
      {
        title: 'სხვა',
        items: [
          { id: 'sc-3', name: 'ჩურჩხელა', description: 'ნიგვზით', price: 4, emoji: '🍬' },
          { id: 'sc-4', name: 'ნაყინი', description: '2 ბურთულა', price: 5, emoji: '🍨' },
          { id: 'sc-5', name: 'ყავა', description: 'კაპუჩინო', price: 4.5, emoji: '☕' },
        ],
      },
    ],
  },
];

export function getRestaurant(id: string | undefined): Restaurant | undefined {
  return RESTAURANTS.find((restaurant) => restaurant.id === id);
}

export function deliveryFeeLabel(fee: number): string {
  return fee === 0 ? 'უფასო მიწოდება' : `მიწოდება ${fee.toFixed(2)} ₾`;
}
