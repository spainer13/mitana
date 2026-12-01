import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuantityStepper } from '@/components/quantity-stepper';
import type { MenuItem } from '@/data/restaurants';
import { colors, formatPrice } from '@/theme';

type Props = {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
};

export function MenuItemRow({ item, quantity, onAdd, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
      <View style={styles.side}>
        <View style={styles.imageBox}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        {quantity === 0 ? (
          <Pressable
            onPress={onAdd}
            accessibilityLabel={`${item.name} — დამატება`}
            hitSlop={8}
            style={styles.addButton}>
            <Text style={styles.addText}>+</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <QuantityStepper quantity={quantity} onIncrease={onAdd} onDecrease={onRemove} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  text: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    color: colors.muted,
  },
  price: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  side: {
    alignItems: 'center',
  },
  imageBox: {
    width: 96,
    height: 96,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 44,
  },
  addButton: {
    position: 'absolute',
    right: -6,
    bottom: -6,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  addText: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.primary,
    marginTop: -2,
  },
  // Absolute, like the + button, so the row keeps its height when it appears.
  stepper: {
    position: 'absolute',
    bottom: -10,
    alignSelf: 'center',
    backgroundColor: colors.white,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});
