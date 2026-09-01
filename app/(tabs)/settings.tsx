import React, { useEffect, useRef, useState } from 'react';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Alert, Linking, ScrollView, StyleSheet, View } from 'react-native';

import { H_PADDING, V_PADDING, GAP } from '.';

import { Text as ThemedText, View as ThemedView } from '@/components/Themed';
import { useAppPreferences } from '@/components/AppPreferences';
import {
  CACHE_SCOPE_DESCRIPTION,
  isStorageAvailable,
  type ThemePreference,
} from '@/components/appStorage';
import { useColorScheme } from '@/components/useColorScheme';
import AnimatedPressable from '@/components/ui/AnimatedPressable';
import Card from '@/components/ui/Card';
import ScreenHero from '@/components/ui/ScreenHero';
import Section from '@/components/ui/Section';
import {
  accentTint,
  appColors,
  errorTint,
  glowShadow,
  radius,
  sphfColors,
  spacing,
  successTint,
  typography,
} from '@/theme';

type CacheFeedback = {
  type: 'success' | 'error';
  message: string;
};

const THEME_OPTIONS: { label: string; value: ThemePreference }[] = [
  { label: 'System', value: 'system' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
];

const SUPPORT_CONTACT = {
  website: 'https://www.swahilipothub.co.ke',
  email: 'mailto:info@swahilipothub.co.ke',
  phone: 'tel:+254114635505',
};

export default function SettingsScreen() {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const tint = accentTint[scheme];
  const onTint = scheme === 'light' ? sphfColors.text.inverseLight : sphfColors.text.inverseDark;

  const { ready, themePreference, setThemePreference, clearContentCache } = useAppPreferences();

  const [clearingCache, setClearingCache] = useState(false);
  const [cacheFeedback, setCacheFeedback] = useState<CacheFeedback | null>(null);
  const successFeedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  useEffect(() => {
    return () => {
      if (successFeedbackTimerRef.current) {
        clearTimeout(successFeedbackTimerRef.current);
      }
    };
  }, []);

  const openExternal = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) {
        setCacheFeedback({
          type: 'error',
          message: 'Unable to open that link on this device right now.',
        });
        return;
      }

      await Linking.openURL(url);
    } catch (error) {
      console.warn('[Settings] Failed to open external link', error);
      setCacheFeedback({
        type: 'error',
        message: 'Unable to open that link on this device right now.',
      });
    }
  };

  const handleClearCache = async () => {
    if (successFeedbackTimerRef.current) {
      clearTimeout(successFeedbackTimerRef.current);
      successFeedbackTimerRef.current = null;
    }
    setClearingCache(true);
    setCacheFeedback(null);
    try {
      const removed = await clearContentCache();
      if (removed === 0) {
        const storageAvailable = await isStorageAvailable();
        if (!storageAvailable) {
          setCacheFeedback({
            type: 'error',
            message: 'Storage unavailable right now. Cache could not be verified or cleared.',
          });
          return;
        }
      }

      setCacheFeedback({
        type: 'success',
        message:
          removed > 0
            ? `Cache cleared. Removed ${removed} cached entr${removed === 1 ? 'y' : 'ies'}.`
            : 'Cache already clear. No cached content was found.',
      });
      successFeedbackTimerRef.current = setTimeout(() => {
        setCacheFeedback(null);
        successFeedbackTimerRef.current = null;
      }, 2500);
    } catch (error) {
      console.warn('[Settings] Failed to clear cache', error);
      setCacheFeedback({
        type: 'error',
        message: 'Could not clear cache. Please try again.',
      });
    } finally {
      setClearingCache(false);
    }
  };

  const confirmClearCache = () => {
    Alert.alert(
      'Clear app cache?',
      `${CACHE_SCOPE_DESCRIPTION}\n\nThis action does not sign you out.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear cache',
          style: 'destructive',
          onPress: () => {
            void handleClearCache();
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHero
          title="Settings"
          subtitle="Manage app behavior, storage, support, and product information."
          height={150}
          titleSize={28}
        />

        <View style={styles.container}>
          <Section title="Account" delay={40}>
            <Card style={styles.textCard}>
              <ThemedText style={[styles.cardBody, { color: colors.textSecondary }]}>
                Account management is unavailable in this build because no authentication backend is
                connected yet.
              </ThemedText>
              <View style={styles.readOnlyRow}>
                <View style={styles.rowLeft}>
                  <View style={[styles.iconWrapSmall, { backgroundColor: colors.surfaceRaised }]}>
                    <Ionicons name="person-circle-outline" size={16} color={tint} />
                  </View>
                  <ThemedText style={styles.rowTitle}>Account status</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Not connected
                </ThemedText>
              </View>
            </Card>
          </Section>

          <Section title="App Preferences" delay={80}>
            <Card style={styles.textCard}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconWrapSmall, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="color-palette-outline" size={16} color={tint} />
                </View>
                <ThemedText style={styles.cardLabel}>Theme</ThemedText>
              </View>
              <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                Choose how the app appears on your device.
              </ThemedText>
              <View style={styles.chipGroup}>
                {THEME_OPTIONS.map((option) => {
                  const selected = themePreference === option.value;
                  return (
                    <AnimatedPressable
                      key={option.value}
                      accessibilityRole="button"
                      accessibilityLabel={`${option.label} theme`}
                      accessibilityState={{ selected, disabled: !ready }}
                      style={[
                        styles.chip,
                        { borderColor: colors.borderStrong, backgroundColor: colors.surface },
                        selected
                          ? [{ backgroundColor: tint, borderColor: tint }, glowShadow(tint, 0.3)]
                          : null,
                      ]}
                      onPress={() => {
                        void setThemePreference(option.value);
                      }}
                      disabled={!ready}>
                      <ThemedText
                        style={[
                          styles.chipLabel,
                          { color: selected ? onTint : colors.textSecondary },
                        ]}>
                        {option.label}
                      </ThemedText>
                    </AnimatedPressable>
                  );
                })}
              </View>
            </Card>
          </Section>

          <Section title="Storage" delay={120}>
            <Card style={styles.textCard}>
              <ThemedText style={[styles.cardBody, { color: colors.textSecondary }]}>
                {CACHE_SCOPE_DESCRIPTION}
              </ThemedText>

              <AnimatedPressable
                style={[
                  styles.destructiveButton,
                  { borderColor: colors.border },
                  clearingCache ? styles.buttonDisabled : null,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Clear app cache"
                accessibilityState={{ busy: clearingCache, disabled: clearingCache }}
                onPress={confirmClearCache}
                disabled={clearingCache}>
                {clearingCache ? (
                  <ActivityIndicator size="small" color={tint} />
                ) : (
                  <>
                    <Ionicons name="trash-outline" size={18} color={tint} />
                    <ThemedText style={[styles.destructiveButtonText, { color: tint }]}>
                      Clear cache
                    </ThemedText>
                  </>
                )}
              </AnimatedPressable>

              {cacheFeedback ? (
                <View style={styles.feedbackRow}>
                  <Ionicons
                    name={cacheFeedback.type === 'success' ? 'checkmark-circle' : 'alert-circle'}
                    size={16}
                    color={
                      cacheFeedback.type === 'success'
                        ? successTint.text[scheme]
                        : errorTint[scheme]
                    }
                  />
                  <ThemedText
                    style={[
                      styles.feedback,
                      {
                        color:
                          cacheFeedback.type === 'success'
                            ? successTint.text[scheme]
                            : errorTint[scheme],
                      },
                    ]}>
                    {cacheFeedback.message}
                  </ThemedText>
                </View>
              ) : null}
            </Card>
          </Section>

          <Section title="Support" delay={160}>
            <Card padded={false}>
              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Replay app onboarding"
                style={styles.listRow}
                onPress={() =>
                  router.push({
                    pathname: '/onboarding',
                    params: { source: 'settings' },
                  })
                }>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="refresh-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Onboarding</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Replay
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Open help"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => router.push('/settings/help')}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="help-circle-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Help</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Open
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Contact support by email"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => {
                  void openExternal(SUPPORT_CONTACT.email);
                }}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="mail-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Email support</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  info@swahilipothub.co.ke
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Call customer care"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => {
                  void openExternal(SUPPORT_CONTACT.phone);
                }}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="call-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Customer care</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  +254 114 635 505
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Visit Swahilipot website"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => {
                  void openExternal(SUPPORT_CONTACT.website);
                }}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="globe-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Website</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  swahilipothub.co.ke
                </ThemedText>
              </AnimatedPressable>
            </Card>
          </Section>

          <Section title="About" delay={200}>
            <Card padded={false}>
              <View style={styles.listRow}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="information-circle-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>App version</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  v{appVersion}
                </ThemedText>
              </View>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Open privacy policy"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => router.push('/settings/privacy')}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="shield-checkmark-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Privacy policy</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Open
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Open terms of use"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => router.push('/settings/terms')}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="document-text-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>Terms of use</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Open
                </ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Open about this app"
                style={[styles.listRow, styles.rowDivider, { borderTopColor: colors.border }]}
                onPress={() => router.push('/settings/about')}>
                <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="apps-outline" size={18} color={tint} />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>About this app</ThemedText>
                </View>
                <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                  Open
                </ThemedText>
              </AnimatedPressable>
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
  textCard: {
    gap: spacing.sm,
  },
  cardBody: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardLabel: {
    fontSize: typography.size.sm,
    fontWeight: '700',
    letterSpacing: typography.letterSpacing.overline,
    textTransform: 'uppercase',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapSmall: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: typography.size.md,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
  },
  readOnlyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  chipLabel: {
    fontSize: typography.size.sm,
    fontWeight: '600',
  },
  destructiveButton: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  destructiveButtonText: {
    fontSize: typography.size.sm + 1,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  feedback: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.tight,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    padding: spacing.md,
  },
  rowText: {
    flex: 1,
    rowGap: 2,
  },
  rowDivider: {
    borderTopWidth: 1,
  },
});
