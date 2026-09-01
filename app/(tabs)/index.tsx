import React from 'react';
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';

import { Text as ThemedText, View as ThemedView } from '@/components/Themed';
import { FM_STREAM, useAudioPlayer } from '@/components/AudioPlayer';
import HomeModuleCard, { type HomeModuleStatus } from '@/components/home/HomeModuleCard';
import HomeErrorBoundary from '@/components/home/HomeErrorBoundary';
import Card from '@/components/ui/Card';
import ScreenHero from '@/components/ui/ScreenHero';
import Section from '@/components/ui/Section';
import { useColorScheme } from '@/components/useColorScheme';
import { appColors, sphfColors, spacing, swahilipotFmColors, typography } from '@/theme';

const HERO_IMAGE = 'https://www.swahilipothub.co.ke/img/theatre.jpg';

const HOME_STATS: { value: string; label: string }[] = [
  { value: '51K+', label: 'Youth reached' },
  { value: '33K+', label: 'Lives improved' },
  { value: '7K+', label: 'Transformed' },
];

export const H_PADDING = 16;
export const V_PADDING = 70;
export const GAP = 12;

function FmModuleCard({ delay, style }: { delay?: number; style?: StyleProp<ViewStyle> }) {
  const { currentTrack, isPlaying, isLoading } = useAudioPlayer();
  const isCurrentStream = currentTrack?.id === FM_STREAM.id;

  const status: HomeModuleStatus =
    isLoading && isCurrentStream
      ? { label: 'Connecting…', tone: 'loading' }
      : isPlaying && isCurrentStream
        ? { label: 'Live now', tone: 'live' }
        : { label: 'Tap to listen', tone: 'idle' };

  return (
    <HomeModuleCard
      icon="podcast"
      title="Swahilipot FM"
      description={FM_STREAM.subtitle ?? FM_STREAM.description ?? ''}
      ctaLabel="Listen live"
      href="/fm"
      status={status}
      accentColor={swahilipotFmColors.primary[600]}
      delay={delay}
      style={style}
    />
  );
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isMultiColumn = width >= 700;
  const scheme = useColorScheme();
  const colors = appColors[scheme];

  return (
    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHero
          image={HERO_IMAGE}
          eyebrow="Swahilipot Hub"
          title="Empowering youth through tech, arts & enterprise"
          subtitle="A creative and innovation hub for East Africa's next generation.">
          <View style={styles.heroStatRow}>
            {HOME_STATS.map((stat) => (
              <View key={stat.label} style={styles.heroStat}>
                <ThemedText style={styles.heroStatValue}>{stat.value}</ThemedText>
                <ThemedText style={styles.heroStatLabel}>{stat.label}</ThemedText>
              </View>
            ))}
          </View>
        </ScreenHero>

        <View style={styles.container}>
          <Section
            title="Explore the app"
            subtitle="Jump into any module below. You can always come back here from the Home tab."
            delay={80}>
            <View style={[styles.cardGrid, isMultiColumn && styles.cardGridMultiColumn]}>
              <HomeErrorBoundary fallbackLabel="Swahilipot FM is unavailable right now. Try the FM tab directly.">
                <FmModuleCard delay={120} style={isMultiColumn && styles.cardMultiColumn} />
              </HomeErrorBoundary>

              <HomeModuleCard
                icon="building"
                title="Foundation"
                description="Programs, community events, and youth upskilling."
                ctaLabel="Explore Foundation"
                href="/foundation"
                accentColor={sphfColors.secondary[600]}
                delay={160}
                style={isMultiColumn && styles.cardMultiColumn}
              />

              <HomeModuleCard
                icon="calendar"
                title="Events"
                description="Schedules and happenings across the Swahilipot ecosystem."
                ctaLabel="View events"
                href="/events"
                accentColor={sphfColors.accent[600]}
                delay={200}
                style={isMultiColumn && styles.cardMultiColumn}
              />
            </View>
          </Section>

          <Section title="More" delay={240}>
            <HomeModuleCard
              icon="cog"
              title="Settings"
              description="Manage your app preferences."
              ctaLabel="Open settings"
              href="/settings"
            />
          </Section>

          <Section title="Key information" delay={280}>
            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <ThemedText style={styles.infoLabel}>Website</ThemedText>
                <ThemedText style={[styles.infoValue, { color: colors.textSecondary }]}>
                  https://www.swahilipothub.co.ke
                </ThemedText>
              </View>
              <View style={styles.infoRow}>
                <ThemedText style={styles.infoLabel}>Contact email</ThemedText>
                <ThemedText style={[styles.infoValue, { color: colors.textSecondary }]}>
                  info@swahilipothub.co.ke
                </ThemedText>
              </View>
              <View style={styles.infoRow}>
                <ThemedText style={styles.infoLabel}>Location</ThemedText>
                <ThemedText style={[styles.infoValue, { color: colors.textSecondary }]}>
                  Mombasa, Kenya
                </ThemedText>
              </View>
            </Card>
          </Section>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  scroll: {
    paddingBottom: V_PADDING,
  },
  container: {
    paddingHorizontal: H_PADDING,
    paddingTop: GAP * 2,
    rowGap: GAP * 2,
  },
  heroStatRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  heroStat: {
    gap: 2,
  },
  heroStatValue: {
    color: sphfColors.gold,
    fontSize: typography.size.xl,
    fontWeight: '800',
  },
  heroStatLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: typography.size.xs,
  },
  cardGrid: {
    gap: GAP,
  },
  cardGridMultiColumn: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cardMultiColumn: {
    flexBasis: '31%',
    flexGrow: 1,
    minWidth: 260,
  },
  infoCard: {
    gap: spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  infoLabel: {
    fontSize: typography.size.sm,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: typography.size.sm,
    flexShrink: 1,
    textAlign: 'right',
  },
});
