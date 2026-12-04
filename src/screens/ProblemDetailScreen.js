import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';

// One problem, explained as three simple questions.
export default function ProblemDetailScreen({ fault, onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>‹ Back</Text>
      </Pressable>

      <Text style={styles.code}>{fault.code} · {fault.severity}</Text>
      <Text style={styles.title}>{fault.title}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. What's wrong?</Text>
        <Text style={styles.body}>{fault.meaning}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Is it safe to drive?</Text>
        <View style={styles.answerCard}>
          <Text style={styles.body}>{fault.canDrive}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. How do I fix it?</Text>
        <Text style={styles.body}>Ask a mechanic to check these, starting with the first:</Text>
        {fault.causes.map((cause, i) => (
          <Text key={cause} style={styles.body}>
            {i + 1}. {cause}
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
  code: { fontSize: 13, color: colors.muted, fontFamily: 'monospace' },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  section: { gap: 6 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  answerCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 14 },
  body: { fontSize: 15, color: '#3F3F46', lineHeight: 22 },
});