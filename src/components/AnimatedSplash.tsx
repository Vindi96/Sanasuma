import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import { useTheme } from '../theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

// ---- Logo shapes (200 × 200 viewBox) ----
// Each arm starts at the bottom centre and grows upward to its hand
const LEFT_ARM = 'M100 166 C46 166 36 106 58 72';   // longer arm, ends higher
const RIGHT_ARM = 'M100 166 C148 166 160 134 150 106'; // shorter arm, ends lower
const LEFT_LEN = 132;  // approximate path lengths (a little extra is fine)
const RIGHT_LEN = 98;

const PALM =
  'M-9 12 C-12 4 -13 -4 -12.5 -10 C-12 -25 12 -25 12.5 -10 C13 -4 12 4 9 12 Z';
const HEART =
  'M100 134 C78 118 68 105 68 92 C68 82 76 75 85 75 C92 75 97 79 100 84 C103 79 108 75 115 75 C124 75 132 82 132 92 C132 105 122 118 100 134 Z';

const SIZE = 200; // same as imageWidth in app.json

// ---- Timing (ms): change these to make it faster or slower ----
const HEART_IN = 500;
const ARMS_GROW = 1100;
const PALMS_IN = 250;
const BREATH_IN = 900;
const BREATH_OUT = 1000;
const BREATHS = 2;
const FADE_OUT = 450;

function Palm({ color }: { color: string }) {
  return (
    <>
      <Path d={PALM} fill={color} />
      <Ellipse cx={11.5} cy={-1} rx={4.5} ry={9.5} transform="rotate(32 11.5 -1)" fill={color} />
    </>
  );
}

export default function AnimatedSplash({ onFinish }: { onFinish: () => void }) {
  const { c } = useTheme();

  const heartIn = useRef(new Animated.Value(0)).current; // 0 → 1 heart appears
  const breathe = useRef(new Animated.Value(1)).current; // heart breathing scale
  const leftDraw = useRef(new Animated.Value(LEFT_LEN)).current;   // dash offset
  const rightDraw = useRef(new Animated.Value(RIGHT_LEN)).current; // dash offset
  const armsShow = useRef(new Animated.Value(0)).current; // hides round caps before drawing
  const palms = useRef(new Animated.Value(0)).current;
  const title = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const ease = Easing.inOut(Easing.sin);

    const oneBreath = Animated.sequence([
      Animated.timing(breathe, { toValue: 1.12, duration: BREATH_IN, easing: ease, useNativeDriver: true }),
      Animated.timing(breathe, { toValue: 1, duration: BREATH_OUT, easing: ease, useNativeDriver: true }),
    ]);

    const animation = Animated.sequence([
      // 1. Heart appears
      Animated.timing(heartIn, {
        toValue: 1,
        duration: HEART_IN,
        easing: Easing.out(Easing.back(1.6)),
        useNativeDriver: true,
      }),

      // 2. Arms grow around it (left is longer, so it takes a bit longer)
      Animated.timing(armsShow, { toValue: 1, duration: 1, useNativeDriver: false }),
      Animated.parallel([
        Animated.timing(leftDraw, {
          toValue: 0,
          duration: ARMS_GROW,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.timing(rightDraw, {
          toValue: 0,
          duration: ARMS_GROW * (RIGHT_LEN / LEFT_LEN),
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: false,
        }),
      ]),

      // 3. Palms appear
      Animated.timing(palms, { toValue: 1, duration: PALMS_IN, useNativeDriver: true }),

      // 4. Heart starts breathing, name fades in
      Animated.parallel([
        Animated.loop(oneBreath, { iterations: BREATHS }),
        Animated.timing(title, { toValue: 1, duration: 700, delay: 300, useNativeDriver: true }),
      ]),

      // 5. Fade into the app
      Animated.timing(fade, { toValue: 0, duration: FADE_OUT, useNativeDriver: true }),
    ]);

    animation.start(({ finished }) => {
      if (finished) onFinish();
    });
    return () => animation.stop();
  }, []);

  const heartScale = Animated.multiply(
    heartIn.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
    breathe,
  );

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: c.bg, opacity: fade }]}
    >
      <View style={{ width: SIZE, height: SIZE }}>
        {/* Arms (drawn gradually) */}
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: armsShow }]}>
          <Svg width={SIZE} height={SIZE} viewBox="0 0 200 200">
            <G transform="translate(0,-12)">
              <AnimatedPath
                d={LEFT_ARM}
                fill="none"
                stroke={c.accent}
                strokeWidth={18}
                strokeLinecap="round"
                strokeDasharray={`${LEFT_LEN} ${LEFT_LEN + 40}`}
                strokeDashoffset={leftDraw}
              />
              <AnimatedPath
                d={RIGHT_ARM}
                fill="none"
                stroke={c.accent}
                strokeWidth={18}
                strokeLinecap="round"
                strokeDasharray={`${RIGHT_LEN} ${RIGHT_LEN + 40}`}
                strokeDashoffset={rightDraw}
              />
            </G>
          </Svg>
        </Animated.View>

        {/* Palms */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              opacity: palms,
              transform: [{ scale: palms.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }],
            },
          ]}
        >
          <Svg width={SIZE} height={SIZE} viewBox="0 0 200 200">
            <G transform="translate(0,-12)">
              <G transform="translate(58,72) rotate(38) translate(0,-4)">
                <Palm color={c.accent} />
              </G>
              <G transform="translate(150,106) rotate(-36) scale(-1,1) translate(0,-4)">
                <Palm color={c.accent} />
              </G>
            </G>
          </Svg>
        </Animated.View>

        {/* Heart: appears first, then breathes */}
        <Animated.View
          style={[StyleSheet.absoluteFill, { opacity: heartIn, transform: [{ scale: heartScale }] }]}
        >
          <Svg width={SIZE} height={SIZE} viewBox="0 0 200 200">
            <G transform="translate(10,2.4) scale(0.9)">
              <Path d={HEART} fill={c.comfort} />
            </G>
          </Svg>
        </Animated.View>
      </View>

      <Animated.Text
        style={{
          marginTop: 8,
          fontSize: 34,
          fontWeight: '700',
          color: c.text,
          opacity: title,
          transform: [{ translateY: title.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
        }}
      >
        Sanasuma
      </Animated.Text>

      <View style={{ height: 60 }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});