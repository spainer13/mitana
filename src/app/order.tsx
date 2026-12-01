import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getRestaurant } from '@/data/restaurants';
import { useNow } from '@/hooks/use-now';
import { ORDER_STEPS, orderStep, useCart } from '@/store/cart';
import { colors, formatPrice, formatTime } from '@/theme';

const MINUTE_MS = 60 * 1000;

export default function OrderScreen() {
  const { activeOrder } = useCart();
  const insets = useSafeAreaInsets();
  // Re-render every second so the status moves forward on its own.
  const now = useNow(1000);

  const goHome = () => router.dismissTo('/');

  if (!activeOrder) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🧾</Text>
        <Text style={styles.emptyText}>აქტიური შეკვეთა არ გაქვს</Text>
        <Pressable onPress={goHome} style={styles.homeButton}>
          <Text style={styles.homeButtonText}>მთავარზე დაბრუნება</Text>
        </Pressable>
      </View>
    );
  }

  const restaurant = getRestaurant(activeOrder.restaurantId);
  const step = orderStep(activeOrder, now);
  const delivered = step === ORDER_STEPS.length - 1;
  const [from, to] = restaurant?.deliveryMinutes ?? [30, 40];
  const eta = `${formatTime(activeOrder.placedAt + from * MINUTE_MS)}–${formatTime(activeOrder.placedAt + to * MINUTE_MS)}`;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.etaCard}>
          <Text style={styles.etaLabel}>{delivered ? 'შეკვეთა მიტანილია' : 'სავარაუდო მიტანა'}</Text>
          <Text style={styles.eta}>{delivered ? '🎉' : eta}</Text>

          <View style={styles.progress}>
            {ORDER_STEPS.map((orderStatus, index) => (
              <View
                key={orderStatus.title}
                style={[styles.progressSegment, index <= step && styles.progressSegmentDone]}
              />
            ))}
          </View>

          <Text style={styles.currentStatus}>
            {ORDER_STEPS[step].emoji} {ORDER_STEPS[step].title}
          </Text>
          <Text style={styles.currentDescription}>{ORDER_STEPS[step].description}</Text>
        </View>

        <Text style={styles.sectionTitle}>შეკვეთის სტატუსი</Text>
        <View style={styles.timeline}>
          {ORDER_STEPS.map((orderStatus, index) => {
            const done = index < step || delivered;
            const current = index === step && !delivered;
            const isLast = index === ORDER_STEPS.length - 1;
            return (
              <View key={orderStatus.title} style={styles.timelineRow}>
                <View style={styles.timelineMarker}>
                  <View
                    style={[
                      styles.dot,
                      done && styles.dotDone,
                      current && styles.dotCurrent,
                    ]}>
                    {done && <Text style={styles.check}>✓</Text>}
                  </View>
                  {!isLast && <View style={[styles.line, index < step && styles.lineDone]} />}
                </View>
                <Text style={[styles.timelineText, index > step && styles.timelineTextFuture]}>
                  {orderStatus.title}
                </Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>შეკვეთა #{activeOrder.id}</Text>
        <View style={styles.details}>
          {restaurant && (
            <Text style={styles.detailsRestaurant}>
              {restaurant.emoji} {restaurant.name}
            </Text>
          )}
          {activeOrder.lines.map(({ item, quantity }) => (
            <View key={item.id} style={styles.detailsRow}>
              <Text style={styles.detailsItem}>
                {quantity} × {item.name}
              </Text>
              <Text style={styles.detailsItem}>{formatPrice(item.price * quantity)}</Text>
            </View>
          ))}
          {activeOrder.discount > 0 && (
            <View style={styles.detailsRow}>
              <Text style={styles.detailsMuted}>ფასდაკლება</Text>
              <Text style={styles.detailsMuted}>−{formatPrice(activeOrder.discount)}</Text>
            </View>
          )}
          <View style={styles.detailsRow}>
            <Text style={styles.detailsMuted}>მიწოდება</Text>
            <Text style={styles.detailsMuted}>
              {activeOrder.deliveryFee === 0 ? 'უფასო' : formatPrice(activeOrder.deliveryFee)}
            </Text>
          </View>
          {activeOrder.tip > 0 && (
            <View style={styles.detailsRow}>
              <Text style={styles.detailsMuted}>ჩაის ფული</Text>
              <Text style={styles.detailsMuted}>{formatPrice(activeOrder.tip)}</Text>
            </View>
          )}
          <View style={[styles.detailsRow, styles.detailsTotal]}>
            <Text style={styles.detailsTotalText}>სულ</Text>
            <Text style={styles.detailsTotalText}>{formatPrice(activeOrder.total)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable onPress={goHome} accessibilityRole="button" style={styles.homeButton}>
          <Text style={styles.homeButtonText}>მთავარზე დაბრუნება</Text>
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
  etaCard: {
    backgroundColor: colors.primarySoft,
    borderRadius: 20,
    padding: 20,
  },
  etaLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  eta: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.text,
    marginTop: 4,
  },
  progress: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 16,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  progressSegmentDone: {
    backgroundColor: colors.primary,
  },
  currentStatus: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  currentDescription: {
    marginTop: 4,
    fontSize: 15,
    color: colors.muted,
  },
  sectionTitle: {
    marginTop: 28,
    marginBottom: 12,
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  timeline: {
    paddingLeft: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 14,
  },
  timelineMarker: {
    alignItems: 'center',
    width: 24,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  dotCurrent: {
    borderColor: colors.primary,
    borderWidth: 7,
  },
  check: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  line: {
    width: 2,
    height: 26,
    backgroundColor: colors.border,
  },
  lineDone: {
    backgroundColor: colors.success,
  },
  timelineText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    paddingTop: 2,
  },
  timelineTextFuture: {
    color: colors.muted,
    fontWeight: '400',
  },
  details: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  detailsRestaurant: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailsItem: {
    fontSize: 15,
    color: colors.text,
  },
  detailsMuted: {
    fontSize: 15,
    color: colors.muted,
  },
  detailsTotal: {
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  detailsTotalText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  homeButton: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: colors.text,
  },
  homeButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  emptyEmoji: {
    fontSize: 56,
  },
  emptyText: {
    fontSize: 17,
    color: colors.muted,
  },
});
