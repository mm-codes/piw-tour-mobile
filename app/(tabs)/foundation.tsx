import React, { useCallback, useState } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, View } from 'react-native';

import { V_PADDING, H_PADDING, GAP } from '.';
import { Text as ThemedText, View as ThemedView } from '@/components/Themed';
import { openExternalLink, type LinkKind } from '@/components/events/links';
import { useColorScheme } from '@/components/useColorScheme';
import AnimatedPressable from '@/components/ui/AnimatedPressable';
import Card from '@/components/ui/Card';
import ScreenHero from '@/components/ui/ScreenHero';
import Section from '@/components/ui/Section';
import {
  accentTint,
  appColors,
  categoryPalette,
  errorTint,
  glowShadow,
  radius,
  sphfColors,
  spacing,
  typography,
} from '@/theme';

const HERO_IMAGE = 'https://www.swahilipothub.co.ke/img/general-people/image7.jpeg';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const CONTACT = {
  website: 'https://www.swahilipothub.co.ke',
  websiteDisplay: 'swahilipothub.co.ke',
  email: 'info@swahilipothub.co.ke',
  phone: '+254114635505',
  phoneDisplay: '+254 114 635 505',
  address: "Swahili Cultural Centre, Mombasa Hospital Road, Opp. Governor's Office, Mombasa, Kenya",
};

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

const PROGRAMS: { name: string; description: string; url: string; icon: IconName }[] = [
  {
    name: 'Case Management',
    description: 'Personalized youth support & guidance.',
    url: 'https://www.swahilipothub.co.ke/programs/case-management',
    icon: 'people-outline',
  },
  {
    name: 'Youth Hub Network',
    description: 'Connecting youth across the region.',
    url: 'https://www.swahilipothub.co.ke/programs/youth-hub-network',
    icon: 'git-network-outline',
  },
  {
    name: 'Digital Literacy',
    description: 'Building digital skills for the future.',
    url: 'https://www.swahilipothub.co.ke/programs/digital-literacy',
    icon: 'laptop-outline',
  },
  {
    name: 'Heritage',
    description: 'Bridging culture and digital practices.',
    url: 'https://www.swahilipothub.co.ke/programs/heritage',
    icon: 'library-outline',
  },
  {
    name: 'Vijana2Thrive',
    description: 'Vijana2Thrive program.',
    url: 'https://www.swahilipothub.co.ke/programs/v2t',
    icon: 'trending-up-outline',
  },
  {
    name: 'Creatives',
    description: 'Music, film, dance & visual arts.',
    url: 'https://www.swahilipothub.co.ke/department/creatives',
    icon: 'color-palette-outline',
  },
  {
    name: 'Scale Up',
    description: 'Accelerating youth entrepreneurship.',
    url: 'https://www.swahilipothub.co.ke/programs/scale-up',
    icon: 'rocket-outline',
  },
];

const IMPACT_STATS: { value: string; label: string }[] = [
  { value: '51,088', label: 'Youth Connected' },
  { value: '33,049', label: 'Lives Improved' },
  { value: '7,263', label: 'Transformed' },
];

const CONTACT_ROWS: {
  key: string;
  title: string;
  value: string;
  label: string;
  kind: LinkKind;
  target: string;
  icon: IconName;
}[] = [
  {
    key: 'directions',
    title: 'Get directions',
    value: CONTACT.address,
    label: `Get directions to ${CONTACT.address}`,
    kind: 'url',
    target: DIRECTIONS_URL,
    icon: 'navigate-outline',
  },
  {
    key: 'email',
    title: 'Email us',
    value: CONTACT.email,
    label: `Email Swahilipot Hub at ${CONTACT.email}`,
    kind: 'email',
    target: CONTACT.email,
    icon: 'mail-outline',
  },
  {
    key: 'phone',
    title: 'Call us',
    value: CONTACT.phoneDisplay,
    label: `Call Swahilipot Hub at ${CONTACT.phoneDisplay}`,
    kind: 'tel',
    target: CONTACT.phone,
    icon: 'call-outline',
  },
  {
    key: 'website',
    title: 'Visit website',
    value: CONTACT.websiteDisplay,
    label: 'Visit the Swahilipot Hub Foundation website',
    kind: 'url',
    target: CONTACT.website,
    icon: 'globe-outline',
  },
];

export default function FoundationScreen() {
  const scheme = useColorScheme();
  const colors = appColors[scheme];
  const tint = accentTint[scheme];
  const onTint = scheme === 'light' ? sphfColors.text.inverseLight : sphfColors.text.inverseDark;

  const [linkBusyKey, setLinkBusyKey] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);

  const handleOpenLink = useCallback(async (key: string, value: string, kind: LinkKind = 'url') => {
    setLinkError(null);
    setLinkBusyKey(key);
    const result = await openExternalLink(value, kind);
    setLinkBusyKey(null);
    if (!result.ok) {
      setLinkError(result.message);
    }
  }, []);

  return (
    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHero
          image={HERO_IMAGE}
          eyebrow="Swahilipot Hub Foundation"
          title="Nurturing youth talent across East Africa"
          subtitle="Technology, arts, and entrepreneurship in the heart of Mombasa."
          height={260}
        />

        <View style={styles.container}>
          <Section title="About" delay={40}>
            <ThemedText style={styles.paragraph}>
              Swahilipot Hub Foundation is a community-based organization focused on empowering
              youth in East Africa through technology, arts, and entrepreneurship. We provide a
              collaborative space where young innovators can learn, create, and grow their ideas
              into sustainable ventures.
            </ThemedText>
          </Section>

          <Section title="Mission & Vision" delay={80}>
            <Card style={styles.textCard}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconWrapSmall, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="flag-outline" size={16} color={tint} />
                </View>
                <ThemedText style={styles.cardLabel}>Mission</ThemedText>
              </View>
              <ThemedText style={styles.paragraph}>
                To empower and transform youth by providing access to safe spaces, building their
                capacity, promoting collaboration and linking them to opportunities for their
                holistic growth and development.
              </ThemedText>
            </Card>
            <Card style={styles.textCard}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconWrapSmall, { backgroundColor: colors.surfaceRaised }]}>
                  <Ionicons name="eye-outline" size={16} color={tint} />
                </View>
                <ThemedText style={styles.cardLabel}>Vision</ThemedText>
              </View>
              <ThemedText style={styles.paragraph}>
                Transformed youth, thriving communities.
              </ThemedText>
            </Card>
          </Section>

          <Section title="Focus areas & programs" delay={120}>
            <Card padded={false}>
              {PROGRAMS.map((program, index) => {
                const programColor = categoryPalette[index % categoryPalette.length];
                return (
                  <AnimatedPressable
                    key={program.name}
                    accessibilityRole="button"
                    accessibilityLabel={`${program.name}. ${program.description} Opens the program page in your browser.`}
                    disabled={linkBusyKey !== null}
                    style={[
                      styles.listRow,
                      index > 0 ? [styles.rowDivider, { borderTopColor: colors.border }] : null,
                    ]}
                    onPress={() => handleOpenLink(program.name, program.url, 'url')}>
                    <View style={[styles.iconWrap, { backgroundColor: `${programColor}1f` }]}>
                      <Ionicons name={program.icon} size={18} color={programColor} />
                    </View>
                    <View style={styles.programText}>
                      <ThemedText style={styles.rowTitle}>{program.name}</ThemedText>
                      <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                        {program.description}
                      </ThemedText>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                  </AnimatedPressable>
                );
              })}
            </Card>
            {linkError ? (
              <ThemedText style={[styles.errorText, { color: errorTint[scheme] }]}>
                {linkError}
              </ThemedText>
            ) : null}
          </Section>

          <Section title="Impact" delay={160}>
            <View style={[styles.impactBanner, glowShadow(sphfColors.primary[700], 0.3)]}>
              {IMPACT_STATS.map((stat, index) => (
                <View key={stat.label} style={[styles.statTile, index > 0 && styles.statDivider]}>
                  <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                  <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
                </View>
              ))}
            </View>
          </Section>

          <Section title="Visit & contact" delay={200}>
            <Card padded={false}>
              {CONTACT_ROWS.map((row, index) => (
                <AnimatedPressable
                  key={row.key}
                  accessibilityRole="button"
                  accessibilityLabel={row.label}
                  disabled={linkBusyKey !== null}
                  style={[
                    styles.listRow,
                    index > 0 ? [styles.rowDivider, { borderTopColor: colors.border }] : null,
                  ]}
                  onPress={() => handleOpenLink(row.key, row.target, row.kind)}>
                  <View style={[styles.iconWrap, { backgroundColor: colors.surfaceRaised }]}>
                    <Ionicons name={row.icon} size={18} color={tint} />
                  </View>
                  <View style={styles.programText}>
                    <ThemedText style={styles.rowTitle}>{row.title}</ThemedText>
                    <ThemedText style={[styles.rowValue, { color: colors.textSecondary }]}>
                      {row.value}
                    </ThemedText>
                  </View>
                </AnimatedPressable>
              ))}
            </Card>

            {linkError ? (
              <ThemedText style={[styles.errorText, { color: errorTint[scheme] }]}>
                {linkError}
              </ThemedText>
            ) : null}
          </Section>

          <Section title="Ways to engage" delay={240}>
            <View style={styles.section}>
              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="View upcoming and past Swahilipot events"
                style={[styles.ctaButton, { backgroundColor: tint }, glowShadow(tint, 0.4)]}
                onPress={() => router.push('/events')}>
                <Ionicons name="calendar-outline" size={18} color={onTint} />
                <ThemedText style={[styles.buttonLabel, { color: onTint }]}>View events</ThemedText>
              </AnimatedPressable>

              <AnimatedPressable
                accessibilityRole="button"
                accessibilityLabel="Listen to Swahilipot FM live"
                style={[
                  styles.ctaButton,
                  styles.ctaButtonOutlined,
                  { borderColor: colors.border, backgroundColor: colors.surface },
                ]}
                onPress={() => router.push('/fm')}>
                <Ionicons name="radio-outline" size={18} color={tint} />
                <ThemedText style={[styles.buttonLabel, { color: tint }]}>
                  Listen to Swahilipot FM
                </ThemedText>
              </AnimatedPressable>
            </View>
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
  title: {
    fontSize: typography.size.x2l,
    fontWeight: '700',
  },
  section: {
    rowGap: spacing.sm,
  },
  paragraph: {
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.relaxed,
  },
  textCard: {
    gap: spacing.sm,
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
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    padding: spacing.md,
  },
  programText: {
    flex: 1,
    rowGap: 2,
  },
  rowDivider: {
    borderTopWidth: 1,
  },
  impactBanner: {
    flexDirection: 'row',
    backgroundColor: sphfColors.primary[900],
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
    rowGap: spacing.xxs,
  },
  statDivider: {
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.15)',
  },
  statValue: {
    color: sphfColors.gold,
    fontSize: typography.size.x2l,
    fontWeight: '800',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: typography.size.xs,
    textAlign: 'center',
  },
  rowTitle: {
    fontSize: typography.size.md,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.base,
  },
  errorText: {
    fontSize: typography.size.sm,
  },
  ctaButton: {
    minHeight: 52,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  ctaButtonOutlined: {
    borderWidth: 1,
  },
  buttonLabel: {
    fontSize: typography.size.md,
    fontWeight: '600',
  },
});
