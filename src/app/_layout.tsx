import { useCallback, useState } from 'react';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import * as SplashScreen from 'expo-splash-screen';
import { migrate } from '../db';
import { LanguageProvider, useLanguage } from '../i18n';
import { useTheme } from '../theme';
import AnimatedSplash from '../components/AnimatedSplash';

SplashScreen.preventAutoHideAsync(); // keep the native splash until the animated one is drawn

function AppStack() {
  const { c } = useTheme();
  const { t } = useLanguage();
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: c.bg },
        headerTintColor: c.text,
        headerShadowVisible: false,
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
  const [showSplash, setShowSplash] = useState(true);
  // Stable, so the splash animation doesn't restart when the layout re-renders.
  const hideSplash = useCallback(() => setShowSplash(false), []);

  return (
    <SQLiteProvider databaseName="sanasuma.db" onInit={migrate}>
      <LanguageProvider>
        <AppStack />
        {showSplash && <AnimatedSplash onFinish={hideSplash} />}
      </LanguageProvider>
    </SQLiteProvider>
  );
}
