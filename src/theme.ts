import { StyleSheet, useColorScheme } from 'react-native';

export const colors = {
  light: {
    primary: '#7B6CB0', primaryLight: '#B7A8E8', healing: '#8FBFA3',
    bg: '#F7F5FB', card: '#FFFFFF', text: '#3D3553', muted: '#8A839C', border: '#E6E1F2',
    comfort: '#E8956F', accent: '#B7A8E8',
  },
  dark: {
    primary: '#9D8FD6', primaryLight: '#6E62A3', healing: '#7FB394',
    bg: '#1E1B29', card: '#2A2639', text: '#EDE9F7', muted: '#A39DB5', border: '#3A3550',
    comfort: '#F0A483', accent: '#A496D9',
  },
};

export type Colors = typeof colors.light;

const makeStyles = (c: Colors) => StyleSheet.create({
  screen: { flex: 1, padding: 20, backgroundColor: c.bg },
  title: { fontSize: 22, fontWeight: '600', color: c.text, marginBottom: 12 },
  text: { fontSize: 16, color: c.text },
  muted: { fontSize: 14, color: c.muted },
  btn: { backgroundColor: c.primary, padding: 16, borderRadius: 16, marginVertical: 6, alignItems: 'center' },
  btnComfort: { backgroundColor: c.comfort, paddingVertical: 28 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  input: { backgroundColor: c.card, color: c.text, borderColor: c.border, borderWidth: 1, borderRadius: 12, padding: 12, fontSize: 16, marginVertical: 8 },
  card: { backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 14, padding: 14, marginVertical: 5 },
  success: { backgroundColor: c.healing, color: '#3D3553', fontSize: 15, fontWeight: '600', textAlign: 'center', borderRadius: 12, padding: 10, marginVertical: 8, overflow: 'hidden' },
});

const light = makeStyles(colors.light);
const dark = makeStyles(colors.dark);

export function useTheme() {
  const isDark = useColorScheme() === 'dark';
  return { s: isDark ? dark : light, c: isDark ? colors.dark : colors.light };
}
