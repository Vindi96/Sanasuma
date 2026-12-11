import { router } from 'expo-router';
import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import { light, success, tap } from '@/haptics';

const STEPS = [
  { count: 5, emoji: '👀' },
  { count: 4, emoji: '✋' },
  { count: 3, emoji: '👂' },
  { count: 2, emoji: '👃' },
  { count: 1, emoji: '👅' },
];

export default function GroundingPage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [found, setFound] = useState(0);

  const done = stepIndex >= STEPS.length;

  const notice = () => {
    const step = STEPS[stepIndex];
    const next = found + 1;
    if (next < step.count) {
      tap();
      setFound(next);
      return;
    }
    // Finished this sense: move on to the next one.
    if (stepIndex === STEPS.length - 1) success();
    else light();
    setStepIndex(stepIndex + 1);
    setFound(0);
  };

  const restart = () => { setStepIndex(0); setFound(0); };

  if (done) {
    return (
      <View style={[s.screen, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ fontSize: 64 }}>🌿</Text>
        <Text style={[s.title, { textAlign: 'center', marginTop: 12 }]}>{t.grounding.done}</Text>
        <Text style={[s.muted, { fontSize: 15, textAlign: 'center', marginBottom: 24, lineHeight: 21 }]}>
          {t.grounding.doneSub}
        </Text>
        <Pressable style={[s.btn, { minWidth: 200 }]} onPress={restart}>
          <Text style={s.btnText}>{t.grounding.again}</Text>
        </Pressable>
        <Pressable style={[s.btn, { minWidth: 200, backgroundColor: c.card, borderWidth: 1, borderColor: c.border }]} onPress={() => router.back()}>
          <Text style={[s.btnText, { color: c.primary }]}>{t.grounding.home}</Text>
        </Pressable>
      </View>
    );
  }

  const step = STEPS[stepIndex];

  return (
    <View style={[s.screen, { justifyContent: 'space-between' }]}>
      {/* Progress through the five senses */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10 }}>
        {STEPS.map((st, i) => (
          <View
            key={st.emoji}
            style={{
              width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
              backgroundColor: i === stepIndex ? c.primaryLight : c.card,
              borderWidth: 1, borderColor: i < stepIndex ? c.healing : c.border,
              opacity: i < stepIndex ? 0.5 : 1,
            }}
          >
            <Text style={{ fontSize: 20 }}>{i < stepIndex ? '✓' : st.emoji}</Text>
          </View>
        ))}
      </View>

      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontSize: 72 }}>{step.emoji}</Text>
        <Text style={[s.title, { fontSize: 26, textAlign: 'center', marginTop: 8 }]}>
          {t.grounding.steps[stepIndex].title}
        </Text>
        <Text style={[s.muted, { fontSize: 15, textAlign: 'center', lineHeight: 21 }]}>{t.grounding.steps[stepIndex].hint}</Text>

        {/* One circle per thing to notice */}
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 28 }}>
          {Array.from({ length: step.count }, (_, i) => (
            <View
              key={i}
              style={{
                width: 22, height: 22, borderRadius: 11,
                backgroundColor: i < found ? c.primary : 'transparent',
                borderWidth: 2, borderColor: c.primary,
              }}
            />
          ))}
        </View>
      </View>

      <View>
        <Pressable
          accessibilityRole="button"
          onPress={notice}
          style={({ pressed }) => [s.btn, { paddingVertical: 22, opacity: pressed ? 0.85 : 1 }]}
        >
          <Text style={[s.btnText, { fontSize: 18 }]}>{t.grounding.noticed}</Text>
        </Pressable>
        <Text style={[s.muted, { textAlign: 'center', marginTop: 8 }]}>
          {t.grounding.sayIt}
        </Text>
      </View>
    </View>
  );
}
