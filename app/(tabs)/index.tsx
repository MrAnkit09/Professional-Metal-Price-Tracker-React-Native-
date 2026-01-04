import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [prices, setPrices] = useState<any>({});
  const [loading, setLoading] = useState<any>({ XAU: true, XAG: true, XPT: true, XPD: true });
  // API Stats state
  const [apiStats, setApiStats] = useState({ used: 0, limit: 100 });
  
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const apiKey = "goldapi-dnkmsmjzerxna-io"; 

  const fetchStats = async () => {
    try {
      const response = await fetch(`https://www.goldapi.io/api/stat`, {
        headers: { "x-access-token": apiKey }
      });
      const data = await response.json();
      if (data && data.requests_month) {
        setApiStats({ 
          used: data.requests_month, 
          limit: 100 // Aapka plan 100 ka hai
        });
      }
    } catch (error) {
      console.log("Stats Error:", error);
    }
  };

  const fetchMetal = async (symbol: string) => {
    try {
      const response = await fetch(`https://www.goldapi.io/api/${symbol}/INR`, {
        headers: { "x-access-token": apiKey }
      });
      const data = await response.json();
      if (data && data.price) {
        setPrices((prev: any) => ({ ...prev, [symbol]: data }));
      }
    } catch (error) { console.log(error); }
    finally { setLoading((prev: any) => ({ ...prev, [symbol]: false })); }
  };

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
    
    const loadData = async () => {
      await fetchStats(); // Sabse pehle stats load karein
      const metals = ['XAU', 'XAG', 'XPT', 'XPD'];
      for (let i = 0; i < metals.length; i++) {
        await fetchMetal(metals[i]);
        if (i < metals.length - 1) await new Promise(res => setTimeout(res, 2000));
      }
      await fetchStats(); // Data load hone ke baad stats update karein
    };
    
    loadData();
  }, []);

  const renderTile = (symbol: string, label: string, color: string, icon: string) => {
    const pricePerGram = prices[symbol]?.price ? (prices[symbol].price / 31.1035) : 0;

    return (
      <Animated.View style={{ opacity: fadeAnim }}>
        <TouchableOpacity 
          style={[styles.tile, { borderLeftColor: color }]} 
          onPress={() => prices[symbol] && router.push({
            pathname: "/details",
            params: { name: label, ...prices[symbol], gramPrice: pricePerGram }
          })}
        >
          <View style={styles.tileHeader}>
            <View style={styles.iconCircle}><Text>{icon}</Text></View>
            <View>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.weightLabel}>Price per 10 gram</Text>
            </View>
          </View>
          <View style={styles.priceContainer}>
            {loading[symbol] ? (
              <ActivityIndicator size="small" color={color} />
            ) : (
              <Text style={styles.price}>
                ₹{(pricePerGram * 10).toLocaleString('en-IN', {maximumFractionDigits: 0})}
              </Text>
            )}
            <View style={styles.badge}><Text style={styles.badgeText}>Live</Text></View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topNav}>
          <Text style={styles.header}>Metals Tracker</Text>
          <View style={styles.dot} />
        </View>
        <Text style={styles.subHeader}>Live Market Rates (INR)</Text>
        
        {renderTile('XAU', 'Gold (24K)', '#FFD700', '🏆')}
        {renderTile('XAG', 'Silver', '#95A5A6', '🥈')}
        {renderTile('XPT', 'Platinum', '#3498DB', '💎')}
        {renderTile('XPD', 'Palladium', '#E67E22', '⚗️')}
      </ScrollView>

      {/* API Usage Counter Section */}
      <View style={styles.counterContainer}>
        <View style={styles.counterHeader}>
          <Text style={styles.counterTitle}>API Request Quota</Text>
          <Text style={styles.counterText}>{apiStats.used} / {apiStats.limit}</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${(apiStats.used / apiStats.limit) * 100}%` }]} />
        </View>
        <Text style={styles.remainingText}>{apiStats.limit - apiStats.used} requests remaining this month</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 100 },
  topNav: { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#27AE60', marginLeft: 10 },
  header: { fontSize: 28, fontWeight: '900', color: '#1A1A1A' },
  subHeader: { fontSize: 14, color: '#A0A0A0', marginBottom: 25, fontWeight: '600' },
  tile: { 
    width: '100%', padding: 20, backgroundColor: '#F9FAFB', borderRadius: 20, 
    marginBottom: 16, borderLeftWidth: 5, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1
  },
  tileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', marginRight: 12, elevation: 2 },
  label: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  weightLabel: { fontSize: 12, color: '#999' },
  priceContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 24, fontWeight: '800', color: '#1A1A1A' },
  badge: { backgroundColor: '#E8F5E9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#2E7D32', fontSize: 10, fontWeight: 'bold' },
  
  // Counter Styles
  counterContainer: { 
    position: 'absolute', bottom: 0, left: 0, right: 0, 
    backgroundColor: '#FFF', padding: 15, borderTopWidth: 1, borderTopColor: '#EEE',
    shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.1, elevation: 10
  },
  counterHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  counterTitle: { fontSize: 12, fontWeight: 'bold', color: '#666' },
  counterText: { fontSize: 12, fontWeight: 'bold', color: '#333' },
  progressBarBg: { height: 6, backgroundColor: '#F0F0F0', borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#007AFF' },
  remainingText: { fontSize: 10, color: '#999', marginTop: 5, textAlign: 'center' }
});