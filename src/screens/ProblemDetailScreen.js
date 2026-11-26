import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors, severityColors } from '../theme';

export default function ProblemDetailScreen({ fault, onBack }) {
  const sev = severityColors(fault.severity);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>‹ Problems</Text>
      </Pressable>

      <View style={styles.tagRow}>
        <Text style={[styles.tag, { color: sev.text, backgroundColor: sev.bg }]}>{fault.severity.toUpperCase()}</Text>
        <Text style={styles.code}>{fault.code} · {fault.type}</Text>
      </View>
      <Text style={styles.title}>{fault.title}</Text>

      <View style={styles.answerCard}>
        <Text style={styles.answerTitle}>Can I keep driving?</Text>
        <Text style={styles.answerText}>{fault.canDrive}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What's going on</Text>
        <Text style={styles.body}>{fault.meaning}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Likely causes</Text>
        {fault.causes.map((cause, i) => (
          <Text key={cause} style={styles.body}>
            {i + 1}. {cause}{i === 0 ? '  (most likely)' : ''}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 18 },
  back: { paddingVertical: 8 },
  backText: { fontSize: 16, fontWeight: '500', color: colors.text },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tag: { fontSize: 12, fontWeight: '700', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, overflow: 'hidden' },
  code: { fontSize: 12, color: colors.muted, fontFamily: 'monospace' },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  answerCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, gap: 4 },
  answerTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  answerText: { fontSize: 15, color: '#27272A', lineHeight: 21 },
  section: { gap: 6 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, color: '#3F3F46', lineHeight: 22 },
});
