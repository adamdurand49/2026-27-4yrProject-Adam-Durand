import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

const tabs = ['Home', 'Problems', 'Settings'];

// Bottom navigation bar. `current` is the selected tab, `onChange` switches tabs.
export default function TabBar({ current, onChange }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const active = tab === current;
        return (
          <Pressable
            key={tab}
            style={styles.tab}
            onPress={() => onChange(tab)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <View style={[styles.dot, active && styles.dotActive]} />
            <Text style={[styles.label, active && styles.labelActive]}>{tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
    paddingBottom: 20,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 6, minHeight: 48 },
  dot: { width: 6, height: 6, borderRadius: 3, marginBottom: 6, backgroundColor: 'transparent' },
  dotActive: { backgroundColor: colors.accent },
  label: { fontSize: 13, color: colors.muted, fontWeight: '500' },
  labelActive: { color: colors.accent, fontWeight: '700' },
});
