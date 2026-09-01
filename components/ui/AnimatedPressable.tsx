import React, { useCallback } from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

type AnimatedPressableProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
};

// Shared press-scale feedback so cards, rows, and buttons feel consistently
// tactile app-wide. Falls back to no motion when the OS reduce-motion setting
// is on.
export default function AnimatedPressable({
  style,
  scaleTo = 0.96,
  onPressIn,
  onPressOut,
  ...rest
}: AnimatedPressableProps) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = useCallback(
    (event: GestureResponderEvent) => {
      scale.value = reducedMotion ? 1 : withSpring(scaleTo, { damping: 18, stiffness: 260 });
      onPressIn?.(event);
    },
    [onPressIn, reducedMotion, scale, scaleTo]
  );

  const handlePressOut = useCallback(
    (event: GestureResponderEvent) => {
      scale.value = reducedMotion ? 1 : withSpring(1, { damping: 18, stiffness: 260 });
      onPressOut?.(event);
    },
    [onPressOut, reducedMotion, scale]
  );

  return (
    <AnimatedPressableBase
      style={[style, animatedStyle]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...rest}
    />
  );
}
