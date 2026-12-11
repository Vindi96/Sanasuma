import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { migrate } from '../db';
import { LanguageProvider, useLanguage } from '../i18n';
import { useTheme } from '../theme';

function AppStack() {
  const { c } = useTheme();
  const { t } = useLanguage();
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: c.bg },
        headerTintColor: c.primary,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: c.bg },
      }}
    >
      <Stack.Screen name="index" options={{ title: t.titles.home }} />
      <Stack.Screen name="breathe" options={{ title: t.titles.breathe }} />
      <Stack.Screen name="mood" options={{ title: t.titles.mood }} />
      <Stack.Screen name="letters" options={{ title: t.titles.letters }} />
      <Stack.Screen name="help" options={{ title: t.titles.help }} />
      <Stack.Screen name="grounding" options={{ title: t.titles.grounding }} />
      <Stack.Screen name="safety-plan" options={{ title: t.titles.safetyPlan }} />
    </Stack>
  );
}

export default function Layout() {
  return (
    <SQLiteProvider databaseName="sanasuma.db" onInit={migrate}>
      <LanguageProvider>
        <AppStack />
      </LanguageProvider>
    </SQLiteProvider>
  );
}
