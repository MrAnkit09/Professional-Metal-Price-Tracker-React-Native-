import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetailsScreen() {
  const params: any = useLocalSearchParams();
  const router = useRouter();

  // Safety check: Agar data string mein hai toh use number mein badlein
  const gramPrice = params.gramPrice ? parseFloat(params.gramPrice) : 0;
  
  // Ounce se 10 Grams mein badalne ka helper
  const toINR10g = (val: any) => {
    const num = parseFloat(val);
    return isNaN(num) ? 0 : (num / 31.1035) * 10;
  };

  const WeightRow = ({ weight, label }: any) => (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>
        {gramPrice > 0 ? `₹${(gramPrice * weight).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : "N/A"}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back to Market</Text>
        </TouchableOpacity>

        <View style={styles.headerSection}>
          <Text style={styles.mainTitle}>{params.name || "Metal"} Market</Text>
          <Text style={styles.priceMain}>
            {gramPrice > 0 ? `₹${(gramPrice * 10).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : "Loading..."}
          </Text>
          <Text style={styles.unit}>per 10 grams (Live INR)</Text>
        </View>

        <Text style={styles.sectionTitle}>Price by Weight</Text>
        <View style={styles.table}>
          <WeightRow weight={1} label="1 Gram" />
          <WeightRow weight={8} label="8 Grams (1 Pavan)" />
          <WeightRow weight={10} label="10 Grams (Tola)" />
          <WeightRow weight={100} label="100 Grams" />
        </View>

        <Text style={styles.sectionTitle}>Market Statistics (10g)</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Day High</Text>
            <Text style={[styles.statValue, { color: '#27AE60' }]}>
              ₹{Math.round(toINR10g(params.high_price)).toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Day Low</Text>
            <Text style={[styles.statValue, { color: '#E74C3C' }]}>
              ₹{Math.round(toINR10g(params.low_price)).toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

        {/* Hum details page par bhi chota sa note dikha sakte hain */}
        <Text style={styles.footerNote}>Prices are converted from Global Ounce rates to INR Grams.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF' },
  container: { padding: 25 },
  backBtn: { marginBottom: 20 },
  backText: { fontSize: 16, color: '#007AFF', fontWeight: '600' },
  headerSection: { alignItems: 'center', marginBottom: 40, backgroundColor: '#F9FAFB', padding: 30, borderRadius: 30 },
  mainTitle: { fontSize: 18, color: '#7F8C8D', fontWeight: '600', textTransform: 'uppercase' },
  priceMain: { fontSize: 42, fontWeight: '900', color: '#1A1A1A', marginVertical: 5 },
  unit: { fontSize: 12, color: '#A0A0A0' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 15, color: '#1A1A1A' },
  table: { backgroundColor: '#FFF', borderRadius: 24, borderWidth: 1, borderColor: '#F0F0F0', marginBottom: 30, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  rowLabel: { fontSize: 15, color: '#636E72' },
  rowValue: { fontSize: 16, fontWeight: '700', color: '#2D3436' },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  statItem: { width: '48%', backgroundColor: '#F9FAFB', padding: 18, borderRadius: 20 },
  statLabel: { fontSize: 11, color: '#B2BEC3', fontWeight: 'bold', marginBottom: 8 },
  statValue: { fontSize: 17, fontWeight: '800' },
  footerNote: { textAlign: 'center', fontSize: 10, color: '#CCC', marginTop: 30 }
});