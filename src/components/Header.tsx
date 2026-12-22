import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

type HeaderProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
};

export function Header({ theme, onToggleTheme, onToggleSidebar }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <View style={[styles.header, isDark ? styles.darkBorder : styles.lightBorder]}>
      <View style={styles.leftGroup}>
        <Pressable
          onPress={onToggleSidebar}
          style={[styles.menuBtn, isDark ? styles.darkMenuBtn : styles.lightMenuBtn]}
          accessibilityLabel="Toggle sidebar menu"
        >
          <Text style={[styles.hamburgerText, isDark ? styles.darkText : styles.lightText]}>
            ☰
          </Text>
        </Pressable>

        <ThemedText type="subtitle">Dzitalinfo Real Estate 1234</ThemedText>
      </View>

      <Pressable onPress={onToggleTheme} style={styles.themeBtn}>
        <ThemedText style={styles.themeBtnText}>
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightMenuBtn: {
    backgroundColor: '#f1f5f9',
    borderColor: '#cbd5e1',
  },
  darkMenuBtn: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
  },
  hamburgerText: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  lightText: { color: '#0f172a' },
  darkText: { color: '#f8fafc' },
  lightBorder: { backgroundColor: '#ffffff', borderBottomColor: '#e2e8f0' },
  darkBorder: { backgroundColor: '#1e293b', borderBottomColor: '#334155' },
  themeBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  themeBtnText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
});
