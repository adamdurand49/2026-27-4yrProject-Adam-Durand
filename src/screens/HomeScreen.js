import { useState } from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { vehicle, faultCodes } from '../data/demoData';

export default function HomeScreen({ scanned, onScanned, onViewProblems, onSelectFault }) {
  const [scanning, setScanning] = useState(false);

  // Pretend scan: wait 3 seconds, then show the demo fault codes.
  // Later, this will send real commands to the OBD-II adapter.
  function startScan() {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      onScanned();
    }, 3000);
  }

  const urgent = faultCodes.find((f) => f.severity === 'Check soon');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={styles.label}>Your car</Text>
        <Text style={styles.carName}>{vehicle.name}</Text>
        <Text style={styles.connected}>● Connected</Text>
      </View>

      {!scanned && !scanning && (
        <View style={styles.center}>
          <Text style={styles.title}>Check your car</Text>
          <Text style={styles.text}>We'll ask your car's computer if it has spotted any problems.</Text>
          <Pressable style={styles.scanButton} onPress={startScan} accessibilityRole="button">
            <Text style={styles.scanButtonText}>Scan</Text>
          </Pressable>
        </View>
      )}

      {scanning && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={styles.title}>Scanning…</Text>
          <Text style={styles.text}>Reading fault codes from your car.</Text>
        </View>
      )}

      {scanned && !scanning && (
        <>
          <View style={styles.statusCard}>
            <Text style={styles.statusTitle}>Your car needs attention</Text>
            <Text style={styles.statusText}>We found {faultCodes.length} problems.</Text>
          </View>

          <Text style={styles.sectionTitle}>Start with this one</Text>
          <Pressable style={styles.faultCard} onPress={() => onSelectFault(urgent)}>
            <Text style={styles.faultTitle}>{urgent.title} ({urgent.code})</Text>
            <Text style={styles.faultText}>{urgent.summary}</Text>
            <Text style={styles.link}>What should I do? ›</Text>
          </Pressable>

          <Pressable onPress={onViewProblems}>
            <Text style={styles.link}>See all {faultCodes.length} problems</Text>
          </Pressable>
          <Pressable onPress={startScan}>
            <Text style={styles.scanAgain}>Scan again</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 20 },
  label: { fontSize: 14, color: colors.muted },
  carName: { fontSize: 20, fontWeight: '700', color: colors.text },
  connected: { fontSize: 13, color: colors.good, marginTop: 2 },
  center: { alignItems: 'center', gap: 16, paddingTop: 30 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  text: { fontSize: 16, color: colors.muted, textAlign: 'center' },
  scanButton: {
    width: 180, height: 180, borderRadius: 90, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center', marginTop: 10,
  },
  scanButtonText: { color: '#FFFFFF', fontSize: 26, fontWeight: '700' },
  statusCard: { backgroundColor: colors.moderateBg, borderRadius: 18, padding: 20, gap: 6 },
  statusTitle: { fontSize: 24, fontWeight: '700', color: colors.text },
  statusText: { fontSize: 16, color: colors.muted },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.muted },
  faultCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 16, gap: 6 },
  faultTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  faultText: { fontSize: 15, color: colors.muted },
  link: { fontSize: 16, fontWeight: '600', color: colors.accent },
  scanAgain: { fontSize: 14, color: colors.muted, textAlign: 'center' },
});