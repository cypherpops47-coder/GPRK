import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function RewardsScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Points & Offres</Text>
      <View style={styles.balance}><Text style={styles.balanceLabel}>Solde contributeur</Text><Text style={styles.balanceValue}>⭐ 1250 pts</Text></View>
      <View style={styles.card}><Text style={styles.offerTitle}>-20 % Parking Indigo</Text><Text style={styles.offerSub}>Coût : 800 pts</Text></View>
      <View style={styles.card}><Text style={styles.offerTitle}>1 heure de stationnement offerte</Text><Text style={styles.offerSub}>Coût : 500 pts</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#fff7ed' }, content: { padding: 18, paddingTop: 54 }, title: { fontSize: 24, fontWeight: '800', marginBottom: 16 }, balance: { backgroundColor: '#ea580c', borderRadius: 18, padding: 20, marginBottom: 14 }, balanceLabel: { color: '#fed7aa', fontWeight: '700' }, balanceValue: { color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 4 }, card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#fed7aa', borderRadius: 16, padding: 16, marginBottom: 10 }, offerTitle: { fontSize: 16, fontWeight: '800' }, offerSub: { color: '#78716c', marginTop: 4 } });
