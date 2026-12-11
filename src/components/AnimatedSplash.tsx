import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import { useLanguage } from '../i18n';
import { useTheme } from '../theme';

const ARMS = 'M62 58 C36 94 46 160 100 160 C154 160 164 94 138 58';
const HEART =
  'M100 132 C78 116 68 103 68 90 C68 80 76 73 85 73 C92 73 97 77 100 82 C103 77 108 73 115 73 C124 73 132 80 132 90 C132 103 122 116 100 132 Z';
const SIZE = 200; // same as imageWidth in app.json, so it lines up with the native splash

export default function AnimatedSplash({ onFinish }: { onFinish: () => void }) {
  const { c } = useTheme();
  const { t } = useLanguage();
  const [breathe] = useState(() => new Animated.Value(1)); // whole logo
  const [beat] = useState(() => new Animated.Value(1)); // heart only
  const [title] = useState(() => new Animated.Value(0)); // app name
  const [fade] = useState(() => new Animated.Value(1)); // whole screen

  useEffect(() => {
    // This screen now covers the app, so the static native splash can go.
    SplashScreen.hideAsync().catch(() => {});

    const heartbeat = Animated.sequence([
      Animated.timing(beat, { toValue: 1.18, duration: 140, useNativeDriver: true }),
      Animated.timing(beat, { toValue: 1, duration: 140, useNativeDriver: true }),
      Animated.timing(beat, { toValue: 1.12, duration: 120, useNativeDriver: true }),
      Animated.timing(beat, { toValue: 1, duration: 220, useNativeDriver: true }),
    ]);
    const ease = Easing.inOut(Easing.sin);

    const animation = Animated.sequence([
      Animated.parallel([
        Animated.sequence([
          Animated.timing(breathe, { toValue: 1.08, duration: 700, easing: ease, useNativeDriver: true }),
          Animated.timing(breathe, { toValue: 1, duration: 700, easing: ease, useNativeDriver: true }),
        ]),
        Animated.sequence([Animated.delay(350), heartbeat]),
        Animated.timing(title, { toValue: 1, duration: 600, delay: 500, useNativeDriver: true }),
      ]),
      Animated.delay(300),
      Animated.timing(fade, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]);
    animation.start(({ finished }) => { if (finished) onFinish(); });
    return () => animation.stop();
  }, [beat, breathe, title, fade, onFinish]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: c.bg, opacity: fade }]}
    >
      <Animated.View style={{ width: SIZE, height: SIZE, transform: [{ scale: breathe }] }}>
        <Svg width={SIZE} height={SIZE} viewBox="0 0 200 200" style={StyleSheet.absoluteFill}>
          <G transform="translate(0,-8)">
            <Path d={ARMS} fill="none" stroke={c.primary} strokeWidth={18} strokeLinecap="round" />
          </G>
        </Svg>
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: beat }] }]}>
          <Svg width={SIZE} height={SIZE} viewBox="0 0 200 200">
            <G transform="translate(0,-8)">
              <Path d={HEART} fill={c.comfort} />
            </G>
          </Svg>
        </Animated.View>
      </Animated.View>

      <Animated.Text
        style={{
          marginTop: 8, fontSize: 34, fontWeight: '700', color: c.text,
          opacity: title,
          transform: [{ translateY: title.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
        }}>
        {t.titles.home}
      </Animated.Text>
      <View style={{ height: 60 }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({ center: { alignItems: 'center', justifyContent: 'center' } });
