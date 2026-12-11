import { Link, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View, Text, Pressable, Linking, ScrollView } from 'react-native';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import type { Contact } from '@/db';

// ⚠️ Confirm these numbers are current before you publish.
const LINES = [
  {
    emoji: '🧠',
    name: 'nmhName',
    detail: 'nmhDetail',
    phone: '1926',
    display: '1926',
  },
  {
    emoji: '🤝',
    name: 'sumName',
    detail: 'sumDetail',
    phone: '0112696666',
    display: '011 269 6666',
  },
] as const;

const EMERGENCY = [
  { emoji: '🚑', name: 'ambulance', phone: '1990' },
  { emoji: '🚓', name: 'police', phone: '119' },
] as const;

const call = (phone: string) => Linking.openURL(`tel:${phone}`);

export default function HelpPage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const db = useSQLiteContext();
  const [people, setPeople] = useState<Contact[]>([]);

  useFocusEffect(
    useCallback(() => {
      db.getAllAsync<Contact>('SELECT * FROM contacts ORDER BY id').then(setPeople);
    }, [db]),
  );

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={[s.title, { fontSize: 24, marginBottom: 4 }]}>{t.help.title}</Text>
      <Text style={[s.muted, { fontSize: 15, marginBottom: 20 }]}>
        {t.help.sub}
      </Text>

      {/* The user's own trusted people, from their safety plan */}
      <Text style={[s.text, { fontWeight: '700', marginBottom: 4 }]}>{t.help.myPeople}</Text>
      {people.length === 0 ? (
        <Link href="/safety-plan" style={[s.muted, { marginBottom: 16 }]}>
          {t.help.addPeople}
        </Link>
      ) : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {people.map(p => (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={t.help.callA11y(p.name)}
              onPress={() => call(p.phone)}
              style={({ pressed }) => ({
                flexDirection: 'row', alignItems: 'center', gap: 6,
                backgroundColor: c.card, borderColor: c.primaryLight, borderWidth: 1.5,
                paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <Text style={[s.text, { fontWeight: '600' }]}>📞 {p.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={[s.text, { fontWeight: '700', marginBottom: 4 }]}>{t.help.helplines}</Text>

      {LINES.map(l => (
        <View key={l.phone} style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16 }]}>
          <View
            style={{
              width: 48, height: 48, borderRadius: 24,
              backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 24 }}>{l.emoji}</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[s.text, { fontWeight: '600' }]}>{t.help[l.name]}</Text>
            <Text style={s.muted}>{t.help[l.detail]}</Text>
            <Text style={[s.text, { fontWeight: '700', marginTop: 4, color: c.primary }]}>{l.display}</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${t.help.callA11y(t.help[l.name])}, ${l.display}`}
            onPress={() => call(l.phone)}
            style={({ pressed }) => ({
              backgroundColor: c.primary,
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 999,
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <Text style={[s.btnText, { fontSize: 15 }]}>{t.help.call}</Text>
          </Pressable>
        </View>
      ))}

      {/* Emergency */}
      <View style={[s.card, { marginTop: 20, borderColor: c.comfort, borderWidth: 1.5, padding: 18 }]}>
        <Text style={[s.text, { fontWeight: '700', fontSize: 17 }]}>{t.help.danger}</Text>
        <Text style={[s.muted, { marginTop: 2, marginBottom: 14 }]}>{t.help.dangerSub}</Text>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {EMERGENCY.map(e => (
            <Pressable
              key={e.phone}
              accessibilityRole="button"
              accessibilityLabel={`${t.help.callA11y(t.help[e.name])}, ${e.phone}`}
              onPress={() => call(e.phone)}
              style={({ pressed }) => ({
                flex: 1,
                alignItems: 'center',
                backgroundColor: c.comfort,
                borderRadius: 14,
                paddingVertical: 12,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <Text style={{ fontSize: 22 }}>{e.emoji}</Text>
              <Text style={{ color: '#3D3553', fontWeight: '700', fontSize: 18 }}>{e.phone}</Text>
              <Text style={{ color: '#3D3553', fontSize: 13 }}>{t.help[e.name]}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text style={[s.muted, { textAlign: 'center', marginTop: 24, lineHeight: 20 }]}>
        {t.help.trust}
      </Text>
    </ScrollView>
  );
}
