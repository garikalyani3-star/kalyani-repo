import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router, usePathname } from 'expo-router';

type FooterProps = {
  theme?: 'light' | 'dark';
};

export function Footer({ theme = 'dark' }: FooterProps) {
  const pathname = usePathname();
  const isDark = theme === 'dark';

  return (
    <View style={[styles.footer, isDark ? styles.darkFooter : styles.lightFooter]}>
      <Text style={[styles.copyText, isDark ? styles.darkText : styles.lightText]}>
        © 2026 Dzitalinfo Real Estate App
      </Text>

      <View style={styles.btnGroup}>
        <Pressable
          style={[styles.btn, pathname === '/' && styles.activeBtn]}
          onPress={() => router.push('/')}
        >
          <Text style={styles.btnText}>Login</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, pathname === '/dashboard' && styles.activeBtn]}
          onPress={() => router.push('/dashboard')}
        >
          <Text style={styles.btnText}>Dashboard</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, pathname === '/master/logins' && styles.activeBtn]}
          onPress={() => router.push('/master/logins')}
        >
          <Text style={styles.btnText}>Logins</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    minHeight: 46,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderTopWidth: 1,
  },
  lightFooter: {
    backgroundColor: '#f8fafc',
    borderTopColor: '#cbd5e1',
  },
  darkFooter: {
    backgroundColor: '#0f172a',
    borderTopColor: '#1e293b',
  },
  copyText: {
    fontSize: 12,
  },
  lightText: {
    color: '#475569',
  },
  darkText: {
    color: '#94a3b8',
  },
  btnGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  btn: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  activeBtn: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});