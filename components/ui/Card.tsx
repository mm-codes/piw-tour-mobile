import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useColorScheme } from '@/components/useColorScheme';
import { appColors, radius, shadows, spacing } from '@/theme';

type CardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
};

// Themed surface used for every card-like block across the app. Uses the real
// `surface` token (not `background`) so cards stay visually distinct from the
// page in dark mode instead of blending into it.
export default function Card({ children, style, padded = true }: CardProps) {
  const scheme = useColorScheme();
  const colors = appColors[scheme];

  return (
    <View
      style={[
        styles.base,
        { backgroundColor: colors.surface, borderColor: colors.border },
        scheme === 'light' ? shadows.soft : null,
        padded ? styles.padded : null,
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  padded: {
    padding: spacing.lg,
  },
});
