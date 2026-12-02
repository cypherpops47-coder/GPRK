import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CarScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ma voiture</Text>
      <View style={styles.card}>
        <View style={styles.activeRow}><Ionicons name="car-sport" size={30} color="#ea580c" /><View><Text style={styles.cardTitle}>Stationnement actif</Text><Text style={styles.sub}>Parking Bellecour • Place B14</Text></View></View>
        <Text style={styles.detail}>Niveau -2 • Garé depuis 1h12</Text>
        <View style={styles.button}><Ionicons name="lock-open" size={18} color="#fff" /><Text style={styles.buttonText}>Je libère la place (+5 pts)</Text></View>
      </View>
      <View style={styles.card}><Text style={styles.cardTitle}>Rappel de fin</Text><Text style={styles.detail}>Alerte configurée 15 minutes avant la fin du stationnement.</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#fff7ed' }, content: { padding: 18, paddingTop: 54 }, title: { fontSize: 24, fontWeight: '800', marginBottom: 16 }, card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#fed7aa', borderRadius: 18, padding: 16, marginBottom: 12 }, activeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 }, cardTitle: { fontSize: 17, fontWeight: '800' }, sub: { color: '#78716c', marginTop: 3 }, detail: { color: '#57534e', marginTop: 14, marginBottom: 14 }, button: { height: 46, borderRadius: 10, backgroundColor: '#ea580c', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, buttonText: { color: '#fff', fontWeight: '800' } });
