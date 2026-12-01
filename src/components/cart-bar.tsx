import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCart } from '@/store/cart';
import { colors, formatPrice } from '@/theme';

/** Floating "view cart" button pinned to the bottom; hidden when the cart is empty. */
export function CartBar() {
  const cart = useCart();
  const insets = useSafeAreaInsets();

  if (cart.itemCount === 0) return null;

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 16) }]}>
      <Pressable
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.bar, pressed && styles.pressed]}>
        <View style={styles.count}>
          <Text style={styles.countText}>{cart.lines.length}</Text>
        </View>
        <Text style={styles.label}>კალათის ნახვა</Text>
        <Text style={styles.total}>{formatPrice(cart.subtotal)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  pressed: {
    opacity: 0.9,
  },
  count: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countText: {
    color: colors.white,
    fontWeight: '700',
  },
  label: {
    flex: 1,
    marginLeft: 12,
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  total: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
