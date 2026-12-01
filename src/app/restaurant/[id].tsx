import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, SectionList, StyleSheet, Text, View } from 'react-native';

import { CartBar } from '@/components/cart-bar';
import { MenuItemRow } from '@/components/menu-item-row';
import { deliveryFeeLabel, getRestaurant, type MenuItem } from '@/data/restaurants';
import { useCart } from '@/store/cart';
import { colors } from '@/theme';

export default function RestaurantScreen() {
  // [id] in the file name becomes this parameter, e.g. /restaurant/burger-bar.
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = getRestaurant(id);
  const cart = useCart();

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>რესტორანი ვერ მოიძებნა</Text>
      </View>
    );
  }

  const [from, to] = restaurant.deliveryMinutes;

  // A cart holds one restaurant's food (one courier, one pickup), so adding
  // from a second restaurant asks before starting a new cart.
  const handleAdd = (item: MenuItem) => {
    const current = cart.restaurant;
    if (current && current.id !== restaurant.id) {
      Alert.alert(
        'ახალი კალათა?',
        `კალათაში უკვე გაქვს პროდუქტები „${current.name}“-დან. გავასუფთაოთ და დავამატოთ ეს?`,
        [
          { text: 'გაუქმება', style: 'cancel' },
          { text: 'დიახ', style: 'destructive', onPress: () => cart.add(restaurant.id, item) },
        ],
      );
      return;
    }
    cart.add(restaurant.id, item);
  };

  const sections = restaurant.menu.map((section) => ({ title: section.title, data: section.items }));

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: restaurant.name }} />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.hero, { backgroundColor: restaurant.color }]}>
              <Text style={styles.heroEmoji}>{restaurant.emoji}</Text>
            </View>
            <Text style={styles.name}>{restaurant.name}</Text>
            <View style={styles.chips}>
              <Text style={styles.chip}>⭐ {restaurant.rating.toFixed(1)}</Text>
              <Text style={styles.chip}>
                🕒 {from}–{to} წთ
              </Text>
              <Text style={styles.chip}>🛵 {deliveryFeeLabel(restaurant.deliveryFee)}</Text>
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <MenuItemRow
            item={item}
            quantity={cart.restaurant?.id === restaurant.id ? cart.quantityOf(item.id) : 0}
            onAdd={() => handleAdd(item)}
            onRemove={() => cart.remove(item.id)}
          />
        )}
      />
      <CartBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    fontSize: 16,
    color: colors.muted,
  },
  list: {
    paddingBottom: 120,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  hero: {
    height: 160,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 84,
  },
  name: {
    marginTop: 14,
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  chip: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 6,
  },
});
