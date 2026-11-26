import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors, severityColors } from '../theme';
import { faultCodes } from '../data/demoData';

export default function ProblemsScreen({ onSelect }) {
  const groups = ['Check soon', 'Not urgent'];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{faultCodes.length} problems found</Text>

      {groups.map((group) => {
        const items = faultCodes.filter((f) => f.severity === group);
        if (items.length === 0) return null;
        const sev = severityColors(group);
        return (
          <View key={group} style={styles.group}>
            <Text style={[styles.groupTitle, { color: sev.text }]}>● {group}</Text>
            {items.map((fault) => (
              <Pressable
                key={fault.code + fault.type}
                style={[styles.card, group === 'Check soon' && { backgroundColor: sev.bg, borderColor: '#FCA5A5' }]}
                onPress={() => onSelect(fault)}
              >
                <View style={styles.cardRow}>
                  <Text style={styles.cardTitle}>{fault.title}</Text>
                  {fault.type === 'Pending' && <Text style={styles.pending}>Not confirmed yet</Text>}
                </View>
                <Text style={styles.cardText}>{fault.summary}</Text>
                <Text style={styles.code}>{fault.code}</Text>
              </Pressable>
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 20 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  group: { gap: 10 },
  groupTitle: { fontSize: 14, fontWeight: '700' },
  card: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 16, gap: 4 },
  cardRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  pending: {
    fontSize: 12, fontWeight: '600', color: '#3F3F46',
    backgroundColor: colors.surface, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2,
  },
  cardText: { fontSize: 14, color: '#3F3F46' },
  code: { fontSize: 12, color: colors.muted, fontFamily: 'monospace' },
});
