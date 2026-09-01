import { Platform } from 'react-native';

export const shadows = {
  soft:
    Platform.select({
      ios: {
        shadowColor: '#111827',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {
        elevation: 4,
      },
      default: {
        elevation: 2,
      },
    }) ?? {},
} as const;

// Elevated shadow tinted with the surface's own color, matching the live
// site's colored button glow (e.g. a navy button casting a navy shadow)
// instead of a flat neutral shadow.
export function glowShadow(color: string, opacity = 0.35) {
  return (
    Platform.select({
      ios: {
        shadowColor: color,
        shadowOpacity: opacity,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        shadowColor: color,
        elevation: 6,
      },
      default: {
        elevation: 3,
      },
    }) ?? {}
  );
}
