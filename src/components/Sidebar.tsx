import { View, Pressable, StyleSheet } from 'react-native';
import { router, usePathname } from 'expo-router';
import { ThemedText } from '@/components/themed-text';

export function Sidebar({ theme }: { theme: 'light' | 'dark' }) {
  const pathname = usePathname();
  const isDark = theme === 'dark';

  return (
    <View style={[styles.sidebar, isDark ? styles.darkSidebar : styles.lightSidebar]}>
      <ThemedText style={styles.menuHeader}>MENU</ThemedText>

      <Pressable
        style={[styles.menuItem, pathname === '/dashboard' && styles.activeItem]}
        onPress={() => router.push('/dashboard')}
      >
        <ThemedText style={pathname === '/dashboard' && styles.activeText}>
          Dashboard
        </ThemedText>
      </Pressable>

      <ThemedText style={styles.sectionTitle}>Master</ThemedText>
      <Pressable
        style={[styles.subMenuItem, pathname === '/master/logins' && styles.activeItem]}
        onPress={() => router.push('/master/logins')}
      >
        <ThemedText style={pathname === '/master/logins' && styles.activeText}>
          ↳ Logins
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 210,
    padding: 16,
    borderRightWidth: 1,
  },
  lightSidebar: { backgroundColor: '#f8fafc', borderRightColor: '#e2e8f0' },
  darkSidebar: { backgroundColor: '#0f172a', borderRightColor: '#334155' },
  menuHeader: { fontSize: 12, fontWeight: '700', opacity: 0.6, marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: '700', marginTop: 14, marginBottom: 4 },
  menuItem: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 6 },
  subMenuItem: { paddingVertical: 8, paddingLeft: 18, paddingRight: 10, borderRadius: 6 },
  activeItem: { backgroundColor: '#2563eb20' },
  activeText: { color: '#2563eb', fontWeight: '700' },
});