import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { CartProvider } from '@/store/cart';
import { FavoritesProvider } from '@/store/favorites';
import { colors } from '@/theme';

// The root layout wraps every screen: the providers sit around the Stack so
// the home, menu, cart and order screens all share one cart and favorites list.
export default function RootLayout() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            // iOS 26 headers are see-through by default and content slides under
            // them; a solid header keeps every screen's content below it.
            headerTransparent: false,
            headerStyle: { backgroundColor: colors.background },
            headerShadowVisible: false,
            headerTintColor: colors.text,
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: colors.background },
          }}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="restaurant/[id]" options={{ title: '' }} />
          <Stack.Screen name="cart" options={{ presentation: 'modal', title: 'კალათა' }} />
          <Stack.Screen
            name="order"
            options={{ title: 'შეკვეთა', headerBackVisible: false, gestureEnabled: false }}
          />
        </Stack>
      </CartProvider>
    </FavoritesProvider>
  );
}
