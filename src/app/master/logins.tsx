import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';

type LoginUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
};

const INITIAL_USERS: LoginUser[] = [
  { id: '1', name: 'Admin User', email: 'admin@dzitalinfo.com', role: 'Admin', active: true },
  { id: '2', name: 'Sales Executive', email: 'sales@dzitalinfo.com', role: 'Agent', active: true },
];

export default function LoginsMasterScreen() {
  const [users, setUsers] = useState<LoginUser[]>(INITIAL_USERS);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Agent');
  const [nextId, setNextId] = useState(3);

  const handleAddUser = () => {
    if (!name.trim() || !email.trim()) return;
    setUsers((prev) => [
      ...prev,
      {
        id: String(nextId),
        name: name.trim(),
        email: email.trim(),
        role: role.trim() || 'Agent',
        active: true,
      },
    ]);
    setNextId((n) => n + 1);
    setName('');
    setEmail('');
  };

  const toggleActive = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u))
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Master — Logins</Text>
      <Text style={styles.subtext}>Create and manage user login access</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Add New Login</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#94a3b8"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            placeholder="Email Address"
            placeholderTextColor="#94a3b8"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            placeholder="Role (e.g. Admin, Agent)"
            placeholderTextColor="#94a3b8"
            value={role}
            onChangeText={setRole}
            style={styles.input}
          />
          <Pressable style={styles.addBtn} onPress={handleAddUser}>
            <Text style={styles.addBtnText}>Add Login</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Login Accounts ({users.length})</Text>
        {users.map((user) => (
          <View key={user.id} style={styles.userRow}>
            <View>
              <Text style={styles.userName}>
                {user.name} · <Text style={styles.userRole}>{user.role}</Text>
              </Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
            <Pressable
              style={[styles.statusBtn, user.active ? styles.activeBtn : styles.inactiveBtn]}
              onPress={() => toggleActive(user.id)}
            >
              <Text style={styles.statusBtnText}>{user.active ? 'Active' : 'Disabled'}</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 20, paddingBottom: 24 },
  heading: { fontSize: 24, fontWeight: '700', color: '#f8fafc' },
  subtext: { fontSize: 14, color: '#94a3b8', marginTop: -12 },
  card: {
    backgroundColor: '#1e293b',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    gap: 12,
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#f8fafc' },
  formRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  input: {
    flex: 1,
    minWidth: 180,
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#ffffff',
    backgroundColor: '#0f172a',
  },
  addBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addBtnText: { color: '#ffffff', fontWeight: '600' },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  userName: { fontSize: 15, fontWeight: '600', color: '#f1f5f9' },
  userRole: { fontSize: 13, color: '#93c5fd' },
  userEmail: { fontSize: 13, color: '#94a3b8', marginTop: 2 },
  statusBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  activeBtn: { backgroundColor: '#15803d' },
  inactiveBtn: { backgroundColor: '#991b1b' },
  statusBtnText: { color: '#ffffff', fontSize: 12, fontWeight: '600' },
});