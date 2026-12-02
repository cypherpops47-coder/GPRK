import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const places = [
  { id: 1, name: 'Parking Bellecour', zone: 'Bellecour • Souterrain', price: '2,40 €/h', walk: 3, spots: 12, pmr: true, ev: true },
  { id: 2, name: 'Rue Victor Hugo', zone: 'Voirie • Résidentiel', price: '1,80 €/h', walk: 2, spots: 4, pmr: true, ev: false },
  { id: 3, name: 'Cour République', zone: 'Privé • Accès badge', price: '2,10 €/h', walk: 5, spots: 7, pmr: false, ev: true },
  { id: 4, name: 'Parking du Collège', zone: 'Public • Extérieur', price: '1,50 €/h', walk: 4, spots: 9, pmr: true, ev: false },
];

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Tout');
  const [selected, setSelected] = useState(1);

  const filtered = places.filter((place) => {
    const matchesQuery = place.name.toLowerCase().includes(query.toLowerCase()) || place.zone.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;
    if (filter === 'PMR') return place.pmr;
    if (filter === 'VÉ') return place.ev;
    return true;
  });

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}><View><Text style={styles.brand}>GeoPark</Text><Text style={styles.tagline}>Moins chercher, mieux se garer</Text></View><View style={styles.points}><Text style={styles.pointsText}>⭐ 1250</Text></View></View>

      <View style={styles.search}>
        <Ionicons name="search" size={20} color="#78716c" />
        <TextInput value={query} onChangeText={setQuery} placeholder="Destination ou quartier" style={styles.input} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {['Tout', 'PMR', 'VÉ'].map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.chip, filter === item && styles.chipActive]}><Text style={[styles.chipText, filter === item && styles.chipTextActive]}>{item}</Text></Pressable>
        ))}
      </ScrollView>

      <View style={styles.banner}><Text style={styles.bannerIcon}>⚠️</Text><Text style={styles.bannerText}><Text style={{ fontWeight: '800' }}>ZFE active</Text> — Crit'Air 1 autorisé</Text></View>

      <View style={styles.mapPlaceholder}><Ionicons name="location" size={28} color="#ea580c" /><Text style={styles.mapText}>Lyon • Places disponibles</Text></View>

      <Text style={styles.sectionTitle}>Places recommandées</Text>
      {filtered.map((place) => (
        <Pressable key={place.id} onPress={() => setSelected(place.id)} style={[styles.card, selected === place.id && styles.cardSelected]}>
          <View style={styles.cardTop}><View style={{ flex: 1 }}><Text style={styles.placeName}>{place.name}</Text><Text style={styles.placeZone}>{place.zone}</Text></View><View style={styles.spotsBadge}><Text style={styles.spotsText}>~{place.spots} places</Text></View></View>
          <View style={styles.meta}><Text style={styles.metaText}>💶 {place.price}</Text><Text style={styles.metaText}>🚶 {place.walk} min</Text>{place.ev && <Text style={styles.metaBlue}>⚡ VE</Text>} {place.pmr && <Text style={styles.metaBlue}>♿ PMR</Text>}</View>
          {selected === place.id && <Pressable style={styles.primaryButton}><Ionicons name="navigate" size={17} color="#fff" /><Text style={styles.primaryText}>Je me gare ici</Text></Pressable>}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff7ed' }, content: { padding: 18, paddingTop: 54, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  brand: { fontSize: 24, fontWeight: '800', color: '#1c1917' }, tagline: { color: '#78716c', fontSize: 13 },
  points: { backgroundColor: '#ffedd5', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#fed7aa' }, pointsText: { color: '#ea580c', fontWeight: '800' },
  search: { height: 52, backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#fed7aa', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 8 }, input: { flex: 1, fontSize: 15, color: '#1c1917' },
  chips: { marginVertical: 12, flexGrow: 0 }, chip: { height: 36, justifyContent: 'center', marginRight: 8, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: '#fed7aa', backgroundColor: '#fff' }, chipActive: { backgroundColor: '#ea580c', borderColor: '#ea580c' }, chipText: { color: '#57534e', fontWeight: '700' }, chipTextActive: { color: '#fff' },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fef3c7', borderWidth: 1, borderColor: '#fde68a', borderRadius: 14, padding: 12, marginBottom: 12 }, bannerIcon: { fontSize: 16 }, bannerText: { flex: 1, color: '#57534e', fontSize: 13 },
  mapPlaceholder: { height: 180, backgroundColor: '#fef3c7', borderRadius: 18, borderWidth: 1, borderColor: '#fed7aa', justifyContent: 'center', alignItems: 'center', marginBottom: 18 }, mapText: { marginTop: 6, color: '#57534e', fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 10, color: '#1c1917' }, card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#fed7aa', borderRadius: 16, padding: 14, marginBottom: 10 }, cardSelected: { borderColor: '#ea580c' }, cardTop: { flexDirection: 'row', alignItems: 'flex-start' }, placeName: { fontSize: 16, fontWeight: '800', color: '#1c1917' }, placeZone: { color: '#78716c', fontSize: 12, marginTop: 2 }, spotsBadge: { backgroundColor: '#dcfce7', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 5 }, spotsText: { color: '#16a34a', fontWeight: '800', fontSize: 11 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 10 }, metaText: { color: '#57534e', fontSize: 12 }, metaBlue: { color: '#2563eb', backgroundColor: '#dbeafe', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 999, fontSize: 11, fontWeight: '700' },
  primaryButton: { height: 44, marginTop: 12, borderRadius: 10, backgroundColor: '#ea580c', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 7 }, primaryText: { color: '#fff', fontWeight: '800' },
});
