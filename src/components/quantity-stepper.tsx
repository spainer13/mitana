import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme';

type Props = {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

export function QuantityStepper({ quantity, onIncrease, onDecrease }: Props) {
  return (
    <View style={styles.stepper}>
      <Pressable onPress={onDecrease} hitSlop={8} accessibilityLabel="შემცირება" style={styles.button}>
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.quantity}>{quantity}</Text>
      <Pressable onPress={onIncrease} hitSlop={8} accessibilityLabel="გაზრდა" style={styles.button}>
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 4,
  },
  button: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sign: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  quantity: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
});
