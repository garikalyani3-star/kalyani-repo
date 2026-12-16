import { useEffect, useState } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider, Slot, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Platform, View, StyleSheet, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import { ThemedView } from '@/components/themed-view';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [hasSyncedScheme, setHasSyncedScheme] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pathname = usePathname();
  const isLoginPage = pathname === '/';

  useEffect(() => {
    if (!hasSyncedScheme && systemScheme) {
      setTheme(systemScheme === 'dark' ? 'dark' : 'light');
      setHasSyncedScheme(true);
    }
  }, [systemScheme, hasSyncedScheme]);

  const toggleTheme = () => {
    setHasSyncedScheme(true);
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      {Platform.OS !== 'web' && <AnimatedSplashOverlay />}

      <ThemedView style={styles.container}>
        {!isLoginPage && (
          <Header
            theme={theme}
            onToggleTheme={toggleTheme}
            onToggleSidebar={toggleSidebar}
          />
        )}

        <View style={styles.body}>
          {!isLoginPage && sidebarOpen && <Sidebar theme={theme} />}
          <View style={styles.content}>
            <Slot />
          </View>
        </View>

        <Footer theme={theme} />
      </ThemedView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  body: { flex: 1, flexDirection: 'row' },
  content: { flex: 1, padding: 16 },
});