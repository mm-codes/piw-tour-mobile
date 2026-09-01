import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text as ThemedText } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import AnimatedPressable from '@/components/ui/AnimatedPressable';
import {
  accentTint,
  appColors,
  glowShadow,
  radius,
  spacing,
  swahilipotFmColors,
  typography,
} from '@/theme';

export type HomeModuleStatus = {
  label: string;
  tone: 'live' | 'loading' | 'idle';
};

type HomeModuleCardProps = {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  title: string;
  description: string;
  ctaLabel: string;
  href: Href;
  status?: HomeModuleStatus;
  accentColor?: string;
  delay?: number;
  style?: StyleProp<ViewStyle>;
};

export default function HomeModuleCard({
  icon,
  title,
  description,
  ctaLabel,
  href,
  status,
  accentColor,
  delay = 0,
  style,
}: HomeModuleCardProps) {
  const router = useRouter();
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const tint = accentColor ?? accentTint[scheme];

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400)} style={style}>
      <AnimatedPressable
        onPress={() => router.push(href)}
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${description}`}
        accessibilityHint={ctaLabel}
        style={[
          styles.card,
          { borderColor: colors.border, backgroundColor: colors.surface },
          glowShadow(tint, 0.12),
        ]}>
        <View style={[styles.iconWrap, { backgroundColor: `${tint}1a` }]} accessible={false}>
          <FontAwesome name={icon} size={18} color={tint} accessible={false} />
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <ThemedText style={styles.title}>{title}</ThemedText>
            {status ? (
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: colors.surfaceRaised },
                  status.tone === 'live' && {
                    backgroundColor: swahilipotFmColors.player.liveBadge,
                  },
                ]}>
                {status.tone === 'live' ? <View style={styles.liveDot} /> : null}
                <ThemedText
                  style={[
                    styles.statusText,
                    { color: colors.textSecondary },
                    status.tone === 'live' && { color: swahilipotFmColors.player.liveText },
                  ]}>
                  {status.label}
                </ThemedText>
              </View>
            ) : null}
          </View>

          <ThemedText style={[styles.description, { color: colors.textSecondary }]}>
            {description}
          </ThemedText>

          <View style={styles.ctaRow}>
            <ThemedText style={[styles.ctaLabel, { color: tint }]}>{ctaLabel}</ThemedText>
            <FontAwesome name="chevron-right" size={12} color={tint} accessible={false} />
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    minHeight: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    fontSize: typography.size.md,
    fontWeight: '700',
    flexShrink: 1,
  },
  description: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: spacing.xs,
  },
  ctaLabel: {
    fontSize: typography.size.sm,
    fontWeight: '700',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  statusText: {
    fontSize: typography.size.xs,
    fontWeight: '600',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: swahilipotFmColors.player.liveDot,
  },
});
