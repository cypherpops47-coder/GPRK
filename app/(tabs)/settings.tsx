import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
  const [cmi, setCmi] = useState(false);
  const [zfe, setZfe] = useState(true);
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Paramètres</Text>
      <View style={styles.card}><Text style={styles.cardTitle}>Profil & Véhicule</Text><Text style={styles.label}>Conducteur</Text><TextInput defaultValue="Lucas" style={styles.input} /><Text style={styles.label}>Véhicule</Text><TextInput defaultValue="Peugeot 208" style={styles.input} /><Text style={styles.label}>Crit'Air</Text><TextInput defaultValue="Crit'Air 1" style={styles.input} /></View>
      <View style={styles.card}><View style={styles.row}><View><Text style={styles.rowTitle}>Carte CMI</Text><Text style={styles.rowSub}>Mettre les places PMR en avant</Text></View><Switch value={cmi} onValueChange={setCmi} /></View><View style={styles.row}><View><Text style={styles.rowTitle}>Alertes ZFE</Text><Text style={styles.rowSub}>Selon la vignette Crit'Air</Text></View><Switch value={zfe} onValueChange={setZfe} /></View></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#fff7ed' }, content: { padding: 18, paddingTop: 54 }, title: { fontSize: 24, fontWeight: '800', marginBottom: 16 }, card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#fed7aa', borderRadius: 18, padding: 16, marginBottom: 12 }, cardTitle: { fontSize: 18, fontWeight: '800', marginBottom: 10 }, label: { color: '#57534e', fontWeight: '700', marginTop: 10, marginBottom: 6 }, input: { height: 48, borderWidth: 1, borderColor: '#fed7aa', borderRadius: 10, paddingHorizontal: 12, backgroundColor: '#fffaf5' }, row: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#fed7aa' }, rowTitle: { fontSize: 15, fontWeight: '800' }, rowSub: { color: '#78716c', marginTop: 3, fontSize: 12 } });
