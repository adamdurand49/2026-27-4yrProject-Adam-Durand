import { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { vehicle, faultCodes, getLiveData } from '../data/demoData';

export default function HomeScreen({ onViewProblems }) {
  const [live, setLive] = useState(getLiveData());
  const [lastScan, setLastScan] = useState(new Date());

  // Refresh the live data every second, like a real adapter would.
  useEffect(() => {
    const timer = setInterval(() => setLive(getLiveData()), 1000);
    return () => clearInterval(timer);
  }, []);

  const urgentCount = faultCodes.filter((f) => f.severity === 'Check soon').length;
  const otherCount = faultCodes.length - urgentCount;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.carName}>{vehicle.name}</Text>
          <Text style={styles.connected}>● Connected</Text>
        </View>
        <Text style={styles.demoBadge}>DEMO</Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.warning}>⚠ Check engine light is on</Text>
        <Text style={styles.statusTitle}>{faultCodes.length} problems found</Text>
        <Text style={styles.statusText}>
          {urgentCount} needs checking soon. {otherCount} aren't urgent.
        </Text>
        <Pressable style={styles.primaryButton} onPress={onViewProblems}>
          <Text style={styles.primaryButtonText}>See what's wrong</Text>
        </Pressable>
        <Pressable onPress={() => setLastScan(new Date())}>
          <Text style={styles.scanAgain}>
            Last checked {lastScan.toLocaleTimeString()} · <Text style={styles.link}>Check again</Text>
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Right now</Text>
      <View style={styles.grid}>
        <LiveTile label="Engine speed" value={live.rpm} unit="rpm" />
        <LiveTile label="Engine temp" value={live.coolant} unit="°C" />
        <LiveTile label="Battery" value={live.battery} unit="V" />
        <LiveTile label="Speed" value={live.speed} unit="km/h" />
      </View>
    </ScrollView>
  );
}

function LiveTile({ label, value, unit }) {
  return (
    <View style={styles.tile}>
      <Text style={styles.tileLabel}>{label}</Text>
      <Text style={styles.tileValue}>
        {value} <Text style={styles.tileUnit}>{unit}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  carName: { fontSize: 20, fontWeight: '700', color: colors.text },
  connected: { fontSize: 13, color: colors.good, marginTop: 2 },
  demoBadge: {
    fontSize: 11, fontWeight: '700', color: colors.muted,
    borderWidth: 1, borderColor: colors.muted, borderStyle: 'dashed', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  statusCard: { backgroundColor: colors.dark, borderRadius: 18, padding: 20, gap: 12 },
  warning: { color: colors.amber, fontWeight: '600', fontSize: 13 },
  statusTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '700' },
  statusText: { color: '#D4D4D8', fontSize: 15 },
  primaryButton: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 15, alignItems: 'center' },
  primaryButtonText: { color: colors.text, fontSize: 17, fontWeight: '600' },
  scanAgain: { color: '#D4D4D8', fontSize: 13, textAlign: 'center' },
  link: { color: '#FFFFFF', fontWeight: '600' },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: { backgroundColor: colors.surface, borderRadius: 14, padding: 14, width: '48%' },
  tileLabel: { fontSize: 13, color: colors.muted },
  tileValue: { fontSize: 24, fontWeight: '700', color: colors.text, marginTop: 4 },
  tileUnit: { fontSize: 14, fontWeight: '500', color: colors.muted },
});
