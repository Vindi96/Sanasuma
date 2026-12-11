import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, Animated, Easing } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useTheme } from '@/theme';
import { useLanguage } from '@/i18n';
import { soft, success } from '@/haptics';
import type { Letter } from '@/db';

/** One letter card. When released, it drifts upward and fades away before it is deleted. */
function LetterCard({ letter, onReleased }: { letter: Letter; onReleased: (id: number) => void }) {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const [progress] = useState(() => new Animated.Value(0));
  const [leaving, setLeaving] = useState(false);

  const release = () => {
    if (leaving) return;
    setLeaving(true);
    soft();
    Animated.timing(progress, {
      toValue: 1,
      duration: 1400,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => onReleased(letter.id));
  };

  const style = {
    opacity: progress.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 0.6, 0] }),
    transform: [
      { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [0, -160] }) },
      { rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-6deg'] }) },
      { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.85] }) },
    ],
  };

  return (
    <Animated.View style={[s.card, style]}>
      <Text style={s.text} numberOfLines={3}>{letter.body}</Text>
      <Pressable onPress={release} disabled={leaving} hitSlop={8}>
        <Text style={{ color: c.primary, marginTop: 8, fontWeight: '600' }}>
          {leaving ? t.letters.flying : t.letters.release}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export default function LettersPage() {
  const { s, c } = useTheme();
  const { t } = useLanguage();
  const db = useSQLiteContext();
  const [body, setBody] = useState('');
  const [letters, setLetters] = useState<Letter[]>([]);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    setLetters(await db.getAllAsync<Letter>('SELECT * FROM letters ORDER BY id DESC'));
  }, [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const save = async () => {
    if (!body.trim()) return;
    await db.runAsync('INSERT INTO letters (body) VALUES (?)', body.trim());
    setBody(''); setMsg(t.letters.saved); load();
  };
  const release = async (id: number) => {
    await db.runAsync('DELETE FROM letters WHERE id = ?', id);
    success();
    setMsg(t.letters.released); load();
  };

  return (
    <View style={s.screen}>
      <TextInput style={[s.input, { height: 140, textAlignVertical: 'top' }]} multiline
        placeholder={t.letters.placeholder} placeholderTextColor={c.muted} value={body} onChangeText={setBody} />
      <Pressable style={s.btn} onPress={save}><Text style={s.btnText}>{t.letters.save}</Text></Pressable>
      {!!msg && <Text style={s.success}>{msg}</Text>}
      <FlatList
        data={letters}
        keyExtractor={l => String(l.id)}
        renderItem={({ item }) => <LetterCard letter={item} onReleased={release} />}
        // Let released letters float above the cards around them.
        removeClippedSubviews={false}
        style={{ overflow: 'visible' }}
      />
    </View>
  );
}
