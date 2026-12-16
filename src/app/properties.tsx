import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';

type PropertyItem = {
  id: string;
  price: string;
  title: string;
  location: string;
  specs: string;
  tag: string;
};

const LISTINGS: PropertyItem[] = [
  {
    id: '1',
    price: '$480,000',
    title: '3 BHK Modern Apartment',
    location: 'Sunset Heights, Austin',
    specs: '1,650 sq.ft · Ready to Move',
    tag: 'Verified',
  },
  {
    id: '2',
    price: '$320,000',
    title: '2 BHK Garden Condo',
    location: 'Oakridge Avenue',
    specs: '1,180 sq.ft · Parking & Gym',
    tag: 'New',
  },
];

export default function PropertiesScreen() {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const filtered = LISTINGS.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        placeholder="Search location, project, or BHK..."
        placeholderTextColor="#94a3b8"
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <View style={styles.toggleRow}>
        <Pressable
          style={[styles.toggleBtn, viewMode === 'list' && styles.activeToggle]}
          onPress={() => setViewMode('list')}
        >
          <Text style={styles.toggleText}>List View</Text>
        </Pressable>
        <Pressable
          style={[styles.toggleBtn, viewMode === 'map' && styles.activeToggle]}
          onPress={() => setViewMode('map')}
        >
          <Text style={styles.toggleText}>Map View</Text>
        </Pressable>
      </View>

      {viewMode === 'map' ? (
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>Map View Placeholder ({filtered.length} properties)</Text>
          <Text style={styles.subText}>Connect react-native-maps or a web map component here.</Text>
        </View>
      ) : (
        filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.price}>{item.price}</Text>
              <Text style={styles.badge}>{item.tag}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subText}>
              {item.location} · {item.specs}
            </Text>

            <View style={styles.actions}>
              <Pressable style={styles.outlineBtn}>
                <Text style={styles.outlineBtnText}>Contact Owner</Text>
              </Pressable>
              <Pressable style={styles.solidBtn}>
                <Text style={styles.solidBtnText}>Schedule Tour</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 14, padding: 16, paddingBottom: 32 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#1e293b',
    color: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  toggleRow: { flexDirection: 'row', gap: 10 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeToggle: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  toggleText: { color: '#ffffff', fontWeight: '600' },
  mapPlaceholder: {
    height: 240,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 6,
  },
  mapText: { color: '#f8fafc', fontSize: 16, fontWeight: '700' },
  card: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: '700', color: '#ffffff' },
  badge: {
    fontSize: 12,
    color: '#93c5fd',
    backgroundColor: '#1d4ed833',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontWeight: '600',
  },
  title: { fontSize: 15, fontWeight: '600', color: '#f1f5f9' },
  subText: { fontSize: 13, color: '#94a3b8' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  outlineBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
  },
  outlineBtnText: { color: '#93c5fd', fontWeight: '600', fontSize: 13 },
  solidBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
  },
  solidBtnText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
});