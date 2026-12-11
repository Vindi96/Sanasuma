import { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, Easing, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import { light, medium, soft, tap } from '@/haptics';

// Each phase has its own feel, so you can follow along with your eyes closed.
const PHASES = [
  { key: 'in', emoji: '🌬️', seconds: 4, scale: 1.6, buzz: medium },
  { key: 'hold', emoji: '🤲', seconds: 4, scale: 1.6, buzz: light },
  { key: 'out', emoji: '😮‍💨', seconds: 6, scale: 1, buzz: soft },
] as const;

export default function BreathePage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const [scale] = useState(() => new Animated.Value(1));
  const [step, setStep] = useState<{ phase: number; left: number }>({ phase: 0, left: PHASES[0].seconds });
  const [running, setRunning] = useState(true);
  const [vibrate, setVibrate] = useState(true);
  // The timer reads this, so switching vibration on/off doesn't restart the exercise.
  const vibrateRef = useRef(true);

  const toggleVibrate = () => {
    const next = !vibrate;
    vibrateRef.current = next;
    setVibrate(next);
    if (next) medium();
  };

  const toggle = () => {
    // Starting again always begins from "Breathe in".
    setStep({ phase: 0, left: PHASES[0].seconds });
    setRunning(r => !r);
  };

  useEffect(() => {
    if (!running) {
      // Stopped: let the circle settle back to its resting size.
      Animated.timing(scale, { toValue: 1, duration: 600, useNativeDriver: true }).start();
      return;
    }

    let phase: number = 0;
    let left: number = PHASES[0].seconds;

    const animate = (i: number) => {
      if (vibrateRef.current) PHASES[i].buzz();
      Animated.timing(scale, {
        toValue: PHASES[i].scale,
        duration: PHASES[i].seconds * 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start();
    };

    animate(0);
    // Tick once a second: count down, then move to the next phase.
    const timer = setInterval(() => {
      left -= 1;
      if (left === 0) {
        phase = (phase + 1) % PHASES.length;
        left = PHASES[phase].seconds;
        animate(phase);
      } else if (vibrateRef.current) {
        tap(); // a tiny tick for each second
      }
      setStep({ phase, left });
    }, 1000);

    return () => { clearInterval(timer); scale.stopAnimation(); };
  }, [scale, running]);

  const current = PHASES[step.phase];

  return (
    <View style={[s.screen, { alignItems: 'center', justifyContent: 'center' }]}>
      <View style={{ width: 250, height: 250, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={{ position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: c.primaryLight, transform: [{ scale }] }}
        />
        <Text style={{ fontSize: 44, fontWeight: '700', color: c.text }}>{running ? `${step.left}s` : '⏸️'}</Text>
      </View>

      <Text style={[s.title, { marginTop: 40, marginBottom: 4 }]}>
        {running ? `${current.emoji} ${t.breathe.phases[current.key]}` : t.breathe.paused}
      </Text>
      <Text style={[s.muted, { marginBottom: 24 }]}>
        {running ? t.breathe.forSeconds(current.seconds) : t.breathe.tapStart}
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
        {PHASES.map((p, i) => {
          const active = running && i === step.phase;
          return (
          <View
            key={p.key}
            style={{
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 999,
              backgroundColor: active ? c.primary : c.card,
              borderWidth: 1,
              borderColor: active ? c.primary : c.border,
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '600', color: active ? '#FFFFFF' : c.muted }}>
              {t.breathe.chips[p.key]} {p.seconds}s
            </Text>
          </View>
          );
        })}
      </View>

      <Text style={s.text}>{t.breathe.safe}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={toggle}
        style={({ pressed }) => [s.btn, { minWidth: 160, marginTop: 16, opacity: pressed ? 0.8 : 1 }]}
      >
        <Text style={s.btnText}>{running ? t.breathe.stop : t.breathe.start}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: vibrate }}
        onPress={toggleVibrate}
        hitSlop={8}
        style={{ marginTop: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: c.border }}
      >
        <Text style={s.muted}>{vibrate ? t.breathe.vibOn : t.breathe.vibOff}</Text>
      </Pressable>
    </View>
  );
}
