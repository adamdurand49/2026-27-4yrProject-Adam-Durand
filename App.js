import { useState } from 'react';
import { View, Text, StyleSheet, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import TabBar from './src/components/TabBar';
import HomeScreen from './src/screens/HomeScreen';
import ProblemsScreen from './src/screens/ProblemsScreen';
import ProblemDetailScreen from './src/screens/ProblemDetailScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { colors } from './src/theme';

export default function App() {
  const [tab, setTab] = useState('Home');
  const [selectedFault, setSelectedFault] = useState(null);
  const [demoMode, setDemoMode] = useState(true);
    const [scanned, setScanned] = useState(false);

  function changeTab(newTab) {
    setSelectedFault(null);
    setTab(newTab);
  }

  function renderScreen() {
    if (!demoMode && tab !== 'Settings') {
      return (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No adapter connected</Text>
          <Text style={styles.emptyText}>Turn on demo data in Settings to try the app.</Text>
        </View>
      );
    }
    if (selectedFault) {
      return <ProblemDetailScreen fault={selectedFault} onBack={() => setSelectedFault(null)} />;
    }
    if (tab === 'Problems') return <ProblemsScreen onSelect={setSelectedFault} />;
    if (tab === 'Settings') return <SettingsScreen demoMode={demoMode} setDemoMode={setDemoMode} />;
    return (
      <HomeScreen
        scanned={scanned}
        onScanned={() => setScanned(true)}
        onViewProblems={() => changeTab('Problems')}
        onSelectFault={setSelectedFault}
      />
    );
  }
  return (
    <View style={styles.app}>
      <StatusBar style="dark" />
      <View style={styles.screen}>{renderScreen()}</View>
      <TabBar current={tab} onChange={changeTab} />
    </View>
  );
}


const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 50,
  },
  screen: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32, gap: 8 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 15, color: colors.muted, textAlign: 'center' },
});
