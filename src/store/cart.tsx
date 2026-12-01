import { createContext, useContext, useState, type ReactNode } from 'react';

import { getRestaurant, type MenuItem, type Restaurant } from '@/data/restaurants';

export type CartLine = {
  item: MenuItem;
  quantity: number;
};

export type Order = {
  id: string;
  restaurantId: string;
  lines: CartLine[];
  deliveryFee: number;
  total: number;
  placedAt: number;
};

export const ORDER_STEPS = [
  { emoji: '📝', title: 'შეკვეთა მიღებულია', description: 'რესტორანმა მიიღო შენი შეკვეთა' },
  { emoji: '👨‍🍳', title: 'მზადდება', description: 'მზარეული ამზადებს შენს კერძებს' },
  { emoji: '🛵', title: 'კურიერი გზაშია', description: 'კურიერი უკვე შენკენ მოდის' },
  { emoji: '🏠', title: 'მიტანილია', description: 'გემრიელად მიირთვი! 🎉' },
];

// Demo only: each status lasts a few seconds so the whole journey fits a
// presentation. A real app would get the status from the server.
const STEP_DURATION_MS = 8000;

export function orderStep(order: Order, now: number): number {
  const elapsed = Math.floor((now - order.placedAt) / STEP_DURATION_MS);
  return Math.min(ORDER_STEPS.length - 1, Math.max(0, elapsed));
}

type CartState = {
  restaurantId: string | null;
  lines: CartLine[];
};

type CartContextValue = {
  restaurant: Restaurant | null;
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  quantityOf: (itemId: string) => number;
  /** Adds one item. Items from another restaurant start a new cart. */
  add: (restaurantId: string, item: MenuItem) => void;
  /** Removes one of the item; the line disappears at zero. */
  remove: (itemId: string) => void;
  activeOrder: Order | null;
  placeOrder: () => void;
};

const EMPTY_CART: CartState = { restaurantId: null, lines: [] };

const CartContext = createContext<CartContextValue | null>(null);

// One shared cart for every screen. React Context is enough at this size,
// so the app needs no extra state library.
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(EMPTY_CART);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  const restaurant = getRestaurant(cart.restaurantId ?? undefined) ?? null;
  const itemCount = cart.lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const deliveryFee = restaurant?.deliveryFee ?? 0;
  const total = subtotal + deliveryFee;

  function add(restaurantId: string, item: MenuItem) {
    setCart((previous) => {
      if (previous.restaurantId !== restaurantId) {
        return { restaurantId, lines: [{ item, quantity: 1 }] };
      }
      const existing = previous.lines.find((line) => line.item.id === item.id);
      const lines = existing
        ? previous.lines.map((line) =>
            line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...previous.lines, { item, quantity: 1 }];
      return { restaurantId, lines };
    });
  }

  function remove(itemId: string) {
    setCart((previous) => {
      const lines = previous.lines
        .map((line) => (line.item.id === itemId ? { ...line, quantity: line.quantity - 1 } : line))
        .filter((line) => line.quantity > 0);
      return lines.length === 0 ? EMPTY_CART : { ...previous, lines };
    });
  }

  function quantityOf(itemId: string): number {
    return cart.lines.find((line) => line.item.id === itemId)?.quantity ?? 0;
  }

  function placeOrder() {
    if (!restaurant || cart.lines.length === 0) return;
    setActiveOrder({
      id: String(Math.floor(1000 + Math.random() * 9000)),
      restaurantId: restaurant.id,
      lines: cart.lines,
      deliveryFee,
      total,
      placedAt: Date.now(),
    });
    setCart(EMPTY_CART);
  }

  const value: CartContextValue = {
    restaurant,
    lines: cart.lines,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    quantityOf,
    add,
    remove,
    activeOrder,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error('useCart must be used inside <CartProvider>');
  }
  return value;
}
