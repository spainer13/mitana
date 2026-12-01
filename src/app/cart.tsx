import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuantityStepper } from '@/components/quantity-stepper';
import { useCart } from '@/store/cart';
import { colors, formatPrice } from '@/theme';

export default function CartScreen() {
  const cart = useCart();
  const insets = useSafeAreaInsets();

  const restaurant = cart.restaurant;

  if (!restaurant) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>კალათა ცარიელია</Text>
        <Text style={styles.emptyText}>დაამატე რამე გემრიელი 🙂</Text>
        <Pressable onPress={() => router.back()} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>რესტორნების ნახვა</Text>
        </Pressable>
      </View>
    );
  }

  const handlePlaceOrder = () => {
    cart.placeOrder();
    // replace (not push): after ordering, "back" should not return to the cart.
    router.replace('/order');
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.restaurant}>
          {restaurant.emoji} {restaurant.name}
        </Text>

        {cart.lines.map(({ item, quantity }) => (
          <View key={item.id} style={styles.line}>
            <View style={styles.lineImage}>
              <Text style={styles.lineEmoji}>{item.emoji}</Text>
            </View>
            <View style={styles.lineText}>
              <Text style={styles.lineName}>{item.name}</Text>
              <Text style={styles.linePrice}>{formatPrice(item.price * quantity)}</Text>
            </View>
            <QuantityStepper
              quantity={quantity}
              onIncrease={() => cart.add(restaurant.id, item)}
              onDecrease={() => cart.remove(item.id)}
            />
          </View>
        ))}

        <Pressable onPress={() => router.back()} style={styles.addMore}>
          <Text style={styles.addMoreText}>+ დაამატე კიდევ</Text>
        </Pressable>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>გადახდის დეტალები</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>პროდუქტები</Text>
            <Text style={styles.summaryValue}>{formatPrice(cart.subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>მიწოდება</Text>
            <Text style={styles.summaryValue}>
              {cart.deliveryFee === 0 ? 'უფასო' : formatPrice(cart.deliveryFee)}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>სულ</Text>
            <Text style={styles.totalValue}>{formatPrice(cart.total)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          onPress={handlePlaceOrder}
          accessibilityRole="button"
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>შეკვეთის გაფორმება</Text>
          <Text style={styles.primaryButtonText}>{formatPrice(cart.total)}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  restaurant: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  lineImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineEmoji: {
    fontSize: 28,
  },
  lineText: {
    flex: 1,
    gap: 4,
  },
  lineName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  linePrice: {
    fontSize: 15,
    color: colors.muted,
  },
  addMore: {
    alignSelf: 'flex-start',
    marginTop: 14,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.surface,
  },
  addMoreText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  summary: {
    marginTop: 28,
    gap: 10,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 15,
    color: colors.muted,
  },
  summaryValue: {
    fontSize: 15,
    color: colors.text,
  },
  totalRow: {
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  primaryButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  pressed: {
    opacity: 0.9,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
    backgroundColor: colors.background,
  },
  emptyEmoji: {
    fontSize: 56,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  emptyText: {
    fontSize: 15,
    color: colors.muted,
  },
  secondaryButton: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: colors.primarySoft,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
});
