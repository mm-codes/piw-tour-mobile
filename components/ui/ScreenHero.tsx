import React, { ReactNode } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text as ThemedText } from '@/components/Themed';
import { sphfColors, spacing, typography } from '@/theme';

type ScreenHeroProps = {
  image?: ImageSourcePropType | string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  height?: number;
  titleSize?: number;
  children?: ReactNode;
};

// Full-bleed hero with a navy gradient scrim, mirroring the live
// swahilipothub.co.ke hero pattern (real photography + bold white heading +
// a soft decorative gold ring) instead of a flat logo-and-text block. Omit
// `image` for a gradient-only banner (e.g. utility screens like Settings).
export default function ScreenHero({
  image,
  eyebrow,
  title,
  subtitle,
  height = 300,
  titleSize = 32,
  children,
}: ScreenHeroProps) {
  const insets = useSafeAreaInsets();
  const source = typeof image === 'string' ? { uri: image } : image;

  return (
    <View style={[{ height: height + insets.top }, styles.base]}>
      {source ? (
        <Image
          source={source}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
      ) : null}
      <View
        pointerEvents="none"
        style={[styles.ring, { top: -120 - insets.top }]}
        accessible={false}
      />
      <LinearGradient
        pointerEvents="none"
        colors={
          source
            ? ['rgba(15,18,45,0.35)', 'rgba(20,26,64,0.65)', 'rgba(11,14,38,0.95)']
            : [sphfColors.primary[700], sphfColors.primary[900]]
        }
        locations={source ? [0, 0.55, 1] : undefined}
        start={source ? undefined : { x: 0, y: 0 }}
        end={source ? undefined : { x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View
        entering={FadeIn.duration(500)}
        style={[styles.content, { paddingTop: insets.top + spacing.xl }]}>
        {eyebrow ? (
          <View style={styles.eyebrowPill}>
            <ThemedText style={styles.eyebrowText}>{eyebrow}</ThemedText>
          </View>
        ) : null}
        <ThemedText
          style={[styles.title, { fontSize: titleSize, lineHeight: titleSize + 6 }]}
          accessibilityRole="header">
          {title}
        </ThemedText>
        {subtitle ? <ThemedText style={styles.subtitle}>{subtitle}</ThemedText> : null}
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: sphfColors.primary[900],
  },
  ring: {
    position: 'absolute',
    alignSelf: 'center',
    width: 340,
    height: 340,
    borderRadius: 170,
    borderWidth: 1,
    borderColor: `${sphfColors.gold}33`,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.x2l,
    justifyContent: 'flex-end',
    gap: spacing.xs,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    backgroundColor: `${sphfColors.gold}26`,
    borderWidth: 1,
    borderColor: `${sphfColors.gold}59`,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs + 1,
    marginBottom: spacing.xxs,
  },
  eyebrowText: {
    color: sphfColors.gold,
    fontSize: typography.size.xs,
    fontWeight: '700',
    letterSpacing: typography.letterSpacing.overline,
    textTransform: 'uppercase',
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 38,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.relaxed,
  },
});
