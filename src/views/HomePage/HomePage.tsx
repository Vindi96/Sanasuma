import { Link, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { quoteOfTheDay } from '@/quote';
import { useLanguage } from '@/i18n';
import type { Strings } from '@/i18n/en';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import type { Mood } from '@/db';

const LINKS = [
  { href: '/grounding', emoji: '🫧', key: 'grounding' },
  { href: '/mood', emoji: '🌤️', key: 'mood' },
  { href: '/letters', emoji: '💌', key: 'letters' },
  { href: '/safety-plan', emoji: '🛟', key: 'safetyPlan' },
  { href: '/help', emoji: '🤝', key: 'help' },
] as const;

function greeting(hour: number, t: Strings) {
  if (hour < 5) return t.home.greetLate;
  if (hour < 12) return t.home.greetMorning;
  if (hour < 17) return t.home.greetAfternoon;
  if (hour < 21) return t.home.greetEvening;
  return t.home.greetNight;
}

export default function HomePage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const db = useSQLiteContext();
  const [lastMood, setLastMood] = useState<Mood | null>(null);

  // Refresh the last check-in each time Home comes back into view.
  useFocusEffect(
    useCallback(() => {
      db.getFirstAsync<Mood>('SELECT * FROM moods ORDER BY id DESC LIMIT 1').then(setLastMood);
    }, [db]),
  );

  const now = new Date();
  const today = now.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' });

  // Link asChild needs a single style object, not an array.
  const comfortStyle = StyleSheet.flatten([
    s.btn,
    s.btnComfort,
    { alignItems: 'flex-start' as const, paddingHorizontal: 20, borderRadius: 20, marginVertical: 0 },
  ]);
  const tileStyle = StyleSheet.flatten([
    s.card,
    { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 14, paddingVertical: 16 },
  ]);

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <LanguageSwitch />

      {/* Greeting */}
      <Text style={[s.title, { fontSize: 26, marginBottom: 2 }]}>{greeting(now.getHours(), t)}</Text>
      <Text style={[s.muted, { marginBottom: 20 }]}>{today}</Text>

      {/* Quote of the day */}
      <View style={[s.card, { borderLeftWidth: 4, borderLeftColor: c.primaryLight, padding: 18, marginBottom: 20 }]}>
        <Text style={[s.muted, { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 6 }]}>
          {t.home.reminder}
        </Text>
        <Text style={[s.text, { fontSize: 18, lineHeight: 26, fontStyle: 'italic' }]}>“{quoteOfTheDay(t.quotes)}”</Text>
      </View>

      {/* Comfort button */}
      <Link href="/breathe" asChild>
        <Pressable style={comfortStyle}>
          <Text style={[s.btnText, { color: '#3D3553', fontSize: 21 }]}>{t.home.hurting}</Text>
          <Text style={{ color: '#3D3553', fontSize: 14, marginTop: 4, opacity: 0.85 }}>
            {t.home.hurtingSub}
          </Text>
        </Pressable>
      </Link>

      {/* Other sections */}
      <Text style={[s.title, { fontSize: 18, marginTop: 28, marginBottom: 6 }]}>{t.home.whatHelps}</Text>
      {LINKS.map(l => (
        <Link key={l.href} href={l.href} asChild>
          <Pressable style={tileStyle}>
            <View
              style={{
                width: 46, height: 46, borderRadius: 23,
                backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 24 }}>{l.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[s.text, { fontWeight: '600' }]}>{t.home.links[l.key].title}</Text>
              <Text style={s.muted}>{t.home.links[l.key].subtitle}</Text>
            </View>
            <Text style={{ fontSize: 22, color: c.muted }}>›</Text>
          </Pressable>
        </Link>
      ))}

      {/* Last check-in */}
      <View style={[s.card, { marginTop: 20, backgroundColor: c.bg, borderStyle: 'dashed' }]}>
        {lastMood ? (
          <Text style={s.text}>
            {t.home.lastCheckIn} {lastMood.emoji} {t.mood.labels[lastMood.label] ?? lastMood.label}
            <Text style={s.muted}>  ·  {lastMood.created_at}</Text>
          </Text>
        ) : (
          <Text style={s.muted}>{t.home.noCheckIns}</Text>
        )}
      </View>

      <Text style={[s.muted, { textAlign: 'center', marginTop: 24, fontSize: 13 }]}>
        {t.home.privacy}
      </Text>
    </ScrollView>
  );
}
