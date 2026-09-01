import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text as ThemedText } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import AnimatedPressable from '@/components/ui/AnimatedPressable';
import { appColors, categoryPalette, radius, spacing, successTint, typography } from '@/theme';

import { formatEventWhenShort } from './format';
import type { EventItem } from './types';

type EventCardProps = {
  event: EventItem;
  onPress: (event: EventItem) => void;
};

function paletteColorFor(id: string) {
  const hash = Array.from(id).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return categoryPalette[hash % categoryPalette.length];
}

export function EventCard({ event, onPress }: EventCardProps) {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const whenLabel = formatEventWhenShort(event);
  const locationLabel = event.location?.venue ?? event.location?.address;
  const fallbackColor = paletteColorFor(event.id);
  const accessibilityLabel = [
    event.title,
    event.status === 'upcoming' ? 'Upcoming event' : 'Past event',
    whenLabel,
    locationLabel,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <AnimatedPressable
      onPress={() => onPress(event)}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={[styles.card, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <View style={styles.media}>
        {event.imageUrl ? (
          <>
            <Image source={{ uri: event.imageUrl }} style={styles.image} contentFit="cover" />
            <LinearGradient
              colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.35)']}
              style={StyleSheet.absoluteFill}
            />
          </>
        ) : (
          <LinearGradient
            colors={[`${fallbackColor}33`, `${fallbackColor}12`]}
            style={styles.imageFallback}>
            <Ionicons name="calendar-outline" size={28} color={fallbackColor} />
          </LinearGradient>
        )}
        <View
          style={[
            styles.statusPill,
            event.status === 'upcoming'
              ? { backgroundColor: successTint.background[scheme] }
              : { backgroundColor: 'rgba(17,24,39,0.6)' },
          ]}>
          <ThemedText
            style={[
              styles.statusText,
              event.status === 'upcoming'
                ? { color: successTint.text[scheme] }
                : { color: '#ffffff' },
            ]}>
            {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
          </ThemedText>
        </View>
      </View>

      <View style={styles.body}>
        <ThemedText style={styles.title} numberOfLines={2}>
          {event.title}
        </ThemedText>

        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <ThemedText style={[styles.metaText, { color: colors.textSecondary }]} numberOfLines={1}>
            {whenLabel}
          </ThemedText>
        </View>

        {locationLabel ? (
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
            <ThemedText
              style={[styles.metaText, { color: colors.textSecondary }]}
              numberOfLines={1}>
              {locationLabel}
            </ThemedText>
          </View>
        ) : null}

        <ThemedText style={[styles.summary, { color: colors.textSecondary }]} numberOfLines={2}>
          {event.summary}
        </ThemedText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  media: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 140,
  },
  imageFallback: {
    width: '100%',
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: spacing.md,
    gap: spacing.xs + 2,
  },
  title: {
    fontSize: typography.size.md,
    fontWeight: '700',
  },
  statusPill: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.pill,
  },
  statusText: {
    fontSize: typography.size.xs,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  metaText: {
    fontSize: typography.size.sm - 1,
    flexShrink: 1,
  },
  summary: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
    marginTop: spacing.xxs,
  },
});
