import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { View, Text, Pressable, TextInput, FlatList } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import type { Mood } from '@/db';

const MOODS = [['😢', 'Sad'], ['😠', 'Angry'], ['💔', 'Hurt'], ['😔', 'Lonely'], ['😐', 'Okay'], ['🙂', 'Better']];

export default function MoodPage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const db = useSQLiteContext();
  const [note, setNote] = useState('');
  const [rows, setRows] = useState<Mood[]>([]);

  const load = useCallback(async () => {
    setRows(await db.getAllAsync<Mood>('SELECT * FROM moods ORDER BY id DESC LIMIT 30'));
  }, [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const save = async (emoji: string, label: string) => {
    await db.runAsync('INSERT INTO moods (emoji, label, note) VALUES (?, ?, ?)', emoji, label, note.trim() || null);
    setNote('');
    load();
  };

  return (
    <View style={s.screen}>
      <TextInput
        style={[s.input, { minHeight: 110, maxHeight: 200, textAlignVertical: 'top' }]}
        multiline
        placeholder={t.mood.placeholder}
        placeholderTextColor={c.muted}
        value={note}
        onChangeText={setNote}
      />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {MOODS.map(([e, l]) => (
          <Pressable key={l} onPress={() => save(e, l)} style={[s.card, { width: '31%', alignItems: 'center' }]}>
            <Text style={{ fontSize: 32 }}>{e}</Text><Text style={s.text}>{t.mood.labels[l] ?? l}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={[s.title, { marginTop: 16 }]}>{t.mood.recent}</Text>
      <FlatList
        data={rows}
        keyExtractor={r => String(r.id)}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.text}>{item.emoji} {t.mood.labels[item.label] ?? item.label}</Text>
            <Text style={s.muted}>{item.created_at}</Text>
            {item.note && <Text style={[s.text, { marginTop: 4 }]}>{item.note}</Text>}
          </View>
        )}
      />
    </View>
  );
}
