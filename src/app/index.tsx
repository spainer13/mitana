import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CartBar } from '@/components/cart-bar';
import { RestaurantCard } from '@/components/restaurant-card';
import {
  ALL_CATEGORY_ID,
  CATEGORIES,
  FAVORITES_CATEGORY_ID,
  RESTAURANTS,
  type Restaurant,
} from '@/data/restaurants';
import { useNow } from '@/hooks/use-now';
import { ORDER_STEPS, orderStep, useCart } from '@/store/cart';
import { useFavorites } from '@/store/favorites';
import { colors } from '@/theme';

function matchesSearch(restaurant: Restaurant, query: string): boolean {
  const text = query.trim().toLowerCase();
  if (text === '') return true;
  if (restaurant.name.toLowerCase().includes(text)) return true;
  // Also search dish names, so typing "ხაჭაპური" finds every place that sells it.
  return restaurant.menu.some((section) =>
    section.items.some((item) => item.name.toLowerCase().includes(text)),
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { activeOrder } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const now = useNow(2000);
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState(ALL_CATEGORY_ID);

  function matchesCategory(restaurant: Restaurant): boolean {
    if (categoryId === ALL_CATEGORY_ID) return true;
    if (categoryId === FAVORITES_CATEGORY_ID) return isFavorite(restaurant.id);
    return restaurant.categoryId === categoryId;
  }

  const restaurants = RESTAURANTS.filter(
    (restaurant) => matchesCategory(restaurant) && matchesSearch(restaurant, query),
  );

  const step = activeOrder ? orderStep(activeOrder, now) : 0;
  const showOrderBanner = activeOrder !== null && step < ORDER_STEPS.length - 1;

  // Passed to FlatList as an element (not a component) so the search field
  // keeps focus while typing.
  const header = (
    <View>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.addressLabel}>მიწოდების მისამართი</Text>
          <Text style={styles.address}>ვაჟა-ფშაველას გამზ. 71 ▾</Text>
        </View>
        <View style={styles.logo}>
          <Text style={styles.logoText}>მიტანა</Text>
        </View>
      </View>

      {showOrderBanner && (
        <Pressable onPress={() => router.push('/order')} style={styles.orderBanner}>
          <Text style={styles.orderEmoji}>{ORDER_STEPS[step].emoji}</Text>
          <View style={styles.orderText}>
            <Text style={styles.orderTitle}>აქტიური შეკვეთა</Text>
            <Text style={styles.orderStatus}>{ORDER_STEPS[step].title}</Text>
          </View>
          <Text style={styles.orderArrow}>›</Text>
        </Pressable>
      )}

      <View style={styles.search}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="მოძებნე რესტორანი ან კერძი"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}>
        {CATEGORIES.map((category) => {
          const selected = category.id === categoryId;
          return (
            <Pressable
              key={category.id}
              onPress={() => setCategoryId(category.id)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={styles.category}>
              <View style={[styles.categoryCircle, selected && styles.categoryCircleSelected]}>
                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
              </View>
              <Text style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
                {category.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.sectionTitle}>რესტორნები ({restaurants.length})</Text>
    </View>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <FlatList
        data={restaurants}
        keyExtractor={(restaurant) => restaurant.id}
        ListHeaderComponent={header}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <RestaurantCard
            restaurant={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(RESTAURANTS[index].id)}
            onPress={() => router.push({ pathname: '/restaurant/[id]', params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          categoryId === FAVORITES_CATEGORY_ID && query.trim() === '' ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🤍</Text>
              <Text style={styles.emptyText}>ჯერ რჩეული არ გაქვს</Text>
              <Text style={styles.emptyHint}>დააჭირე გულს რესტორნის ბარათზე</Text>
            </View>
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🤷</Text>
              <Text style={styles.emptyText}>ვერაფერი მოიძებნა</Text>
            </View>
          )
        }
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
  list: {
    paddingBottom: 120,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  addressLabel: {
    fontSize: 13,
    color: colors.muted,
  },
  address: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginTop: 2,
  },
  logo: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  logoText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 15,
  },
  orderBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    gap: 12,
  },
  orderEmoji: {
    fontSize: 28,
  },
  orderText: {
    flex: 1,
  },
  orderTitle: {
    fontSize: 13,
    color: colors.muted,
  },
  orderStatus: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  orderArrow: {
    fontSize: 28,
    color: colors.primary,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 10,
    fontSize: 16,
    color: colors.text,
  },
  categories: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 4,
  },
  category: {
    alignItems: 'center',
    width: 76,
    gap: 6,
  },
  categoryCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryCircleSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  categoryEmoji: {
    fontSize: 30,
  },
  categoryLabel: {
    fontSize: 13,
    color: colors.muted,
  },
  categoryLabelSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 40,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 16,
    color: colors.muted,
  },
  emptyHint: {
    fontSize: 14,
    color: colors.muted,
  },
});
