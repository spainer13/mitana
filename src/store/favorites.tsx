import { createContext, useContext, useState, type ReactNode } from 'react';

type FavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (restaurantId: string) => boolean;
  toggleFavorite: (restaurantId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

// Kept apart from the cart: favorites are a different concern and survive
// placing an order, so each gets its own small provider.
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  function isFavorite(restaurantId: string): boolean {
    return favoriteIds.includes(restaurantId);
  }

  function toggleFavorite(restaurantId: string) {
    setFavoriteIds((previous) =>
      previous.includes(restaurantId)
        ? previous.filter((id) => id !== restaurantId)
        : [...previous, restaurantId],
    );
  }

  return (
    <FavoritesContext.Provider value={{ favoriteIds, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const value = useContext(FavoritesContext);
  if (!value) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return value;
}
