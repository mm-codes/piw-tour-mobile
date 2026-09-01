import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text as ThemedText } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { appColors, radius, sphfColors, spacing, typography } from '@/theme';

export default function HomeHero() {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const hintTint = scheme === 'dark' ? '#93c5fd' : sphfColors.primary[700];
  const hintBg = scheme === 'dark' ? sphfColors.primary[900] : sphfColors.primary[50];

  return (
    <Animated.View entering={FadeInDown.duration(450)} style={styles.hero}>
      <Image
        source={require('@/assets/images/sph-logo.png')}
        style={styles.logo}
        contentFit="contain"
        accessible
        accessibilityLabel="Swahilipot Hub Foundation logo"
      />
      <ThemedText style={styles.title} accessibilityRole="header">
        Welcome to Swahilipot Hub
      </ThemedText>
      <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
        Swahilipot Hub Foundation is a community-based organization focused on empowering youth in
        East Africa through technology, arts, and entrepreneurship.
      </ThemedText>
      <View style={[styles.hint, { backgroundColor: hintBg }]}>
        <Ionicons name="sparkles" size={14} color={hintTint} />
        <ThemedText style={[styles.hintText, { color: hintTint }]}>
          Pick a module below to get started
        </ThemedText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
  },
  logo: {
    width: 220,
    height: 44,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: typography.size.x2l,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.relaxed,
  },
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    marginTop: spacing.xxs,
  },
  hintText: {
    fontSize: typography.size.sm,
    fontWeight: '600',
  },
});
