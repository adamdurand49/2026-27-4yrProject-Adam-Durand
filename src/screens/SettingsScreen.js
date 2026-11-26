import { View, Text, Switch, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function SettingsScreen({ demoMode, setDemoMode }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.groupTitle}>ADAPTER</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowText}>OBDII adapter</Text>
          <Text style={styles.connected}>● {demoMode ? 'Demo' : 'Not connected'}</Text>
        </View>
      </View>

      <Text style={styles.groupTitle}>DEMO</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.rowText}>Use demo data</Text>
            <Text style={styles.rowSub}>Try the app without a car</Text>
          </View>
          <Switch value={demoMode} onValueChange={setDemoMode} />
        </View>
      </View>

      <Text style={styles.groupTitle}>GENERAL</Text>
      <View style={styles.card}>
        <View style={[styles.row, styles.divider]}>
          <Text style={styles.rowText}>Units</Text>
          <Text style={styles.rowSub}>km · °C</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Version</Text>
          <Text style={styles.rowSub}>0.1 (prototype)</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 10 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 10 },
  groupTitle: { fontSize: 13, fontWeight: '700', color: colors.muted, letterSpacing: 0.5, marginTop: 10 },
  card: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 56 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowText: { fontSize: 16, color: colors.text },
  rowSub: { fontSize: 13, color: colors.muted },
  connected: { fontSize: 13, color: colors.good, fontWeight: '500' },
});
