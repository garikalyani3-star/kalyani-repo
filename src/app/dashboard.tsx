import { useState } from 'react';
import { View, Text, Switch, Pressable, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ExecDashboardScreen() {
  const [onDuty, setOnDuty] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.greeting}>Hello, Marcus 1234 Vance</Text>
        <View style={styles.dutyRow}>
          <Text style={styles.dutyText}>
            Status: {onDuty ? 'Online / On Duty' : 'Offline'}
          </Text>
          <Switch value={onDuty} onValueChange={setOnDuty} />
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>24</Text>
          <Text style={styles.kpiLabel}>Assigned</Text>
        </View>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>142</Text>
          <Text style={styles.kpiLabel}>Verified</Text>
        </View>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>8</Text>
          <Text style={styles.kpiLabel}>Pending</Text>
        </View>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>4.9★</Text>
          <Text style={styles.kpiLabel}>Rating</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Pressable style={styles.actionBtn} onPress={() => router.push('/exec/verify')}>
          <Text style={styles.actionText}>Start Inspection</Text>
        </Pressable>
        <Pressable style={styles.actionBtn} onPress={() => router.push('/exec/listings')}>
          <Text style={styles.actionText}>Assigned Leads</Text>
        </Pressable>
      </View>

      <View style={styles.scheduleCard}>
        <Text style={styles.sectionTitle}>Today&apos;s Schedule</Text>
        <Text style={styles.scheduleItem}>• 3 Site Inspections scheduled</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 16, padding: 16, paddingBottom: 32 },
  heroCard: {
    backgroundColor: '#1d4ed8',
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  greeting: { fontSize: 20, fontWeight: '700', color: '#ffffff' },
  dutyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dutyText: { color: '#eff6ff', fontWeight: '600' },
  kpiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiBox: {
    flex: 1,
    minWidth: 120,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  kpiNum: { fontSize: 20, fontWeight: '700', color: '#ffffff' },
  kpiLabel: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  quickActions: { flexDirection: 'row', gap: 10 },
  actionBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionText: { color: '#ffffff', fontWeight: '600' },
  scheduleCard: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    padding: 14,
    gap: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#f8fafc' },
  scheduleItem: { fontSize: 14, color: '#cbd5e1' },
});
