import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text as ThemedText } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { accentTint, appColors, radius, spacing, typography } from '@/theme';

type HomeSectionProps = {
  title: string;
  subtitle?: string;
  delay?: number;
  children: ReactNode;
};

export default function HomeSection({ title, subtitle, delay = 0, children }: HomeSectionProps) {
  const scheme = useColorScheme();
  const colors = appColors[scheme];

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400)} style={styles.section}>
      <View style={styles.titleRow}>
        <View style={[styles.accentBar, { backgroundColor: accentTint[scheme] }]} />
        <ThemedText style={styles.title} accessibilityRole="header">
          {title}
        </ThemedText>
      </View>
      {subtitle ? (
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          {subtitle}
        </ThemedText>
      ) : null}
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  accentBar: {
    width: 4,
    height: 16,
    borderRadius: radius.sm,
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
  },
  content: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
});
