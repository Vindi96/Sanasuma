import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { LANGS, useLanguage } from '@/i18n';
import { tap } from '@/haptics';

/** EN · සිං · த pill switch. */
export function LanguageSwitch() {
  const { c } = useTheme();
  const { lang, setLang, t } = useLanguage();

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t.langName}
      style={{ flexDirection: 'row', alignSelf: 'flex-end', backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 999, padding: 3 }}
    >
      {LANGS.map(l => {
        const active = l.code === lang;
        return (
          <Pressable
            key={l.code}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            onPress={() => { if (!active) { tap(); setLang(l.code); } }}
            hitSlop={4}
            style={{ paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: active ? c.primary : 'transparent' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: active ? '#FFFFFF' : c.muted }}>{l.short}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
