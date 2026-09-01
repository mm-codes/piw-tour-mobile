import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text as ThemedText, View as ThemedView } from '@/components/Themed';
import { EventCard } from '@/components/events/EventCard';
import { fetchEvents } from '@/components/events/data';
import type { EventItem, EventStatus } from '@/components/events/types';
import { useColorScheme } from '@/components/useColorScheme';
import AnimatedPressable from '@/components/ui/AnimatedPressable';
import {
  accentTint,
  appColors,
  glowShadow,
  radius,
  sphfColors,
  spacing,
  typography,
} from '@/theme';

import { V_PADDING, H_PADDING, GAP } from '..';

type Filter = EventStatus;

type ReloadRequest = {
  token: number;
  isRefresh: boolean;
};

export default function EventsScreen() {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const tint = accentTint[scheme];
  const onTint = scheme === 'light' ? sphfColors.text.inverseLight : sphfColors.text.inverseDark;

  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('upcoming');
  const [reload, setReload] = useState<ReloadRequest>({ token: 0, isRefresh: false });

  useEffect(() => {
    let cancelled = false;

    const loadEvents = async () => {
      if (reload.isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const data = await fetchEvents();
        if (!cancelled) {
          setEvents(data);
        }
      } catch (err) {
        console.error('Failed to load events:', err);
        if (!cancelled) {
          setError('Failed to load events. Please try again.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    void loadEvents();

    return () => {
      cancelled = true;
    };
  }, [reload]);

  const retry = useCallback(() => {
    setReload((current) => ({ token: current.token + 1, isRefresh: false }));
  }, []);

  const refresh = useCallback(() => {
    setReload((current) => ({ token: current.token + 1, isRefresh: true }));
  }, []);

  const handleOpenEvent = useCallback((event: EventItem) => {
    router.push(`/events/${event.id}`);
  }, []);

  const visibleEvents = (events ?? []).filter((event) => event.status === filter);

  return (
    <ThemedView style={styles.page}>
      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <ThemedText style={styles.title}>Events</ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Schedules and happenings across the Swahilipot ecosystem.
        </ThemedText>

        <View style={styles.filterRow} accessibilityRole="tablist">
          <FilterTab
            label="Upcoming"
            active={filter === 'upcoming'}
            onPress={() => setFilter('upcoming')}
          />
          <FilterTab label="Past" active={filter === 'past'} onPress={() => setFilter('past')} />
        </View>
      </Animated.View>

      {loading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={tint} />
          <ThemedText style={[styles.stateText, { color: colors.textSecondary }]}>
            Loading events…
          </ThemedText>
        </View>
      ) : error ? (
        <View style={styles.stateContainer}>
          <Ionicons name="alert-circle-outline" size={32} color={sphfColors.status.error} />
          <ThemedText style={[styles.stateText, { color: colors.textSecondary }]}>
            {error}
          </ThemedText>
          <AnimatedPressable
            style={[styles.retryButton, { backgroundColor: tint }, glowShadow(tint, 0.35)]}
            accessibilityRole="button"
            accessibilityLabel="Retry loading events"
            onPress={retry}>
            <ThemedText style={[styles.retryButtonText, { color: onTint }]}>Try again</ThemedText>
          </AnimatedPressable>
        </View>
      ) : visibleEvents.length === 0 ? (
        <View style={styles.stateContainer}>
          <Ionicons name="calendar-clear-outline" size={32} color={colors.textMuted} />
          <ThemedText style={[styles.stateText, { color: colors.textSecondary }]}>
            {filter === 'upcoming'
              ? 'No upcoming events right now. Check back soon.'
              : 'No past events to show yet.'}
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={visibleEvents}
          keyExtractor={(event) => event.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 60).duration(350)}>
              <EventCard event={item} onPress={handleOpenEvent} />
            </Animated.View>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={tint} />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </ThemedView>
  );
}

function FilterTab({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const tint = accentTint[scheme];
  const onTint = scheme === 'light' ? sphfColors.text.inverseLight : sphfColors.text.inverseDark;

  return (
    <AnimatedPressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={`${label} events`}
      style={[
        styles.filterTab,
        { borderColor: colors.borderStrong, backgroundColor: colors.surface },
        active ? [{ backgroundColor: tint, borderColor: tint }, glowShadow(tint, 0.3)] : null,
      ]}>
      <ThemedText
        style={[
          styles.filterTabText,
          { color: colors.textSecondary },
          active ? { color: onTint } : null,
        ]}>
        {label}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  header: {
    paddingHorizontal: H_PADDING,
    paddingTop: V_PADDING,
    paddingBottom: spacing.xxs,
    rowGap: GAP,
  },
  title: {
    fontSize: typography.size.x2l,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.relaxed,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterTab: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  filterTabText: {
    fontSize: typography.size.sm,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: H_PADDING,
    paddingTop: GAP,
    paddingBottom: V_PADDING,
    rowGap: GAP,
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: H_PADDING,
    rowGap: spacing.md - 2,
  },
  stateText: {
    fontSize: typography.size.sm,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: spacing.xxs,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.pill,
  },
  retryButtonText: {
    fontSize: typography.size.sm,
    fontWeight: '600',
  },
});
