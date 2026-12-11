import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Linking } from 'react-native';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import { light } from '@/haptics';
import type { Contact, PlanItem } from '@/db';

const SECTIONS = [
  { key: 'signs', emoji: '⚠️' },
  { key: 'calm', emoji: '🌿' },
  { key: 'reasons', emoji: '💜' },
] as const;

export default function SafetyPlanPage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const db = useSQLiteContext();
  const [items, setItems] = useState<PlanItem[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const load = useCallback(async () => {
    setItems(await db.getAllAsync<PlanItem>('SELECT * FROM plan_items ORDER BY id'));
    setContacts(await db.getAllAsync<Contact>('SELECT * FROM contacts ORDER BY id'));
  }, [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const addItem = async (section: string) => {
    const text = (drafts[section] ?? '').trim();
    if (!text) return;
    await db.runAsync('INSERT INTO plan_items (section, text) VALUES (?, ?)', section, text);
    setDrafts(d => ({ ...d, [section]: '' }));
    light();
    load();
  };
  const removeItem = async (id: number) => {
    await db.runAsync('DELETE FROM plan_items WHERE id = ?', id);
    load();
  };

  const addContact = async () => {
    if (!name.trim() || !phone.trim()) return;
    await db.runAsync('INSERT INTO contacts (name, phone) VALUES (?, ?)', name.trim(), phone.replace(/[^\d+]/g, ''));
    setName(''); setPhone('');
    light();
    load();
  };
  const removeContact = async (id: number) => {
    await db.runAsync('DELETE FROM contacts WHERE id = ?', id);
    load();
  };

  const removeBtn = (onPress: () => void, label: string) => (
    <Pressable onPress={onPress} hitSlop={10} accessibilityLabel={t.safety.remove(label)}>
      <Text style={{ color: c.muted, fontSize: 18, paddingHorizontal: 4 }}>✕</Text>
    </Pressable>
  );

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={[s.muted, { fontSize: 15, lineHeight: 21, marginBottom: 12 }]}>
        {t.safety.intro}
      </Text>

      {SECTIONS.map(sec => (
        <View key={sec.key} style={[s.card, { padding: 16, marginVertical: 8 }]}>
          <Text style={[s.text, { fontWeight: '700', fontSize: 17 }]}>{sec.emoji} {t.safety.sections[sec.key].title}</Text>
          <Text style={[s.muted, { marginBottom: 8 }]}>{t.safety.sections[sec.key].hint}</Text>

          {items.filter(i => i.section === sec.key).map(i => (
            <View key={i.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 }}>
              <Text style={{ color: c.primary, fontSize: 16 }}>•</Text>
              <Text style={[s.text, { flex: 1 }]}>{i.text}</Text>
              {removeBtn(() => removeItem(i.id), i.text)}
            </View>
          ))}

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TextInput
              style={[s.input, { flex: 1, backgroundColor: c.bg }]}
              placeholder={t.safety.sections[sec.key].placeholder}
              placeholderTextColor={c.muted}
              value={drafts[sec.key] ?? ''}
              onChangeText={t => setDrafts(d => ({ ...d, [sec.key]: t }))}
              onSubmitEditing={() => addItem(sec.key)}
              returnKeyType="done"
            />
            <Pressable
              onPress={() => addItem(sec.key)}
              accessibilityLabel={t.safety.addTo(t.safety.sections[sec.key].title)}
              style={{ backgroundColor: c.primary, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '600' }}>+</Text>
            </Pressable>
          </View>
        </View>
      ))}

      {/* Trusted people */}
      <View style={[s.card, { padding: 16, marginVertical: 8 }]}>
        <Text style={[s.text, { fontWeight: '700', fontSize: 17 }]}>{t.safety.people}</Text>
        <Text style={[s.muted, { marginBottom: 8 }]}>{t.safety.peopleHint}</Text>

        {contacts.map(p => (
          <View key={p.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={[s.text, { fontWeight: '600' }]}>{p.name}</Text>
              <Text style={s.muted}>{p.phone}</Text>
            </View>
            <Pressable
              onPress={() => Linking.openURL(`tel:${p.phone}`)}
              accessibilityLabel={t.help.callA11y(p.name)}
              style={{ backgroundColor: c.primary, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999 }}
            >
              <Text style={[s.btnText, { fontSize: 14 }]}>{t.safety.call}</Text>
            </Pressable>
            {removeBtn(() => removeContact(p.id), p.name)}
          </View>
        ))}

        <TextInput
          style={[s.input, { backgroundColor: c.bg }]}
          placeholder={t.safety.namePh}
          placeholderTextColor={c.muted}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[s.input, { backgroundColor: c.bg }]}
          placeholder={t.safety.phonePh}
          placeholderTextColor={c.muted}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <Pressable
          style={[s.btn, { opacity: name.trim() && phone.trim() ? 1 : 0.5 }]}
          onPress={addContact}
          disabled={!name.trim() || !phone.trim()}
        >
          <Text style={s.btnText}>{t.safety.addPerson}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
