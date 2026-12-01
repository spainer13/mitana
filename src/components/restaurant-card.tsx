import { Pressable, StyleSheet, Text, View } from 'react-native';

import { deliveryFeeLabel, type Restaurant } from '@/data/restaurants';
import { colors } from '@/theme';

type Props = {
  restaurant: Restaurant;
  onPress: () => void;
};

export function RestaurantCard({ restaurant, onPress }: Props) {
  const [from, to] = restaurant.deliveryMinutes;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.hero, { backgroundColor: restaurant.color }]}>
        <Text style={styles.heroEmoji}>{restaurant.emoji}</Text>
        <View style={styles.timeBadge}>
          <Text style={styles.timeText}>
            {from}–{to} წთ
          </Text>
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>
          ⭐ {restaurant.rating.toFixed(1)} · {deliveryFeeLabel(restaurant.deliveryFee)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  pressed: {
    opacity: 0.85,
  },
  hero: {
    height: 150,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 72,
  },
  timeBadge: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  info: {
    paddingTop: 10,
    gap: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 14,
    color: colors.muted,
  },
});
