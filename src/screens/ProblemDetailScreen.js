import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors, severityColors } from '../theme';
import { faultCodes } from '../data/demoData';

// One problem, explained as three simple steps.
export default function ProblemDetailScreen({ fault, onBack, onGetFixed, onTryMyself }) {
  const [showDetails, setShowDetails] = useState(false);
  const position = faultCodes.indexOf(fault) + 1;
  const sev = severityColors(fault.severity);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>‹ All problems</Text>
      </Pressable>

      <Text style={[styles.position, { color: sev.text }]}>
        Problem {position} of {faultCodes.length} · {fault.severity}
      </Text>
      <Text style={styles.title}>{fault.title}</Text>
      <Text style={styles.code}>Code {fault.code}</Text>

      <Step number={1} title="What's wrong?">
        <Text style={styles.body}>{fault.meaning}</Text>
      </Step>

      <Step number={2} title="Is it safe to drive?">
        <View style={[styles.answerCard, { backgroundColor: sev.bg }]}>
          <Text style={styles.body}>{fault.canDrive}</Text>
        </View>
        {fault.warning && <Text style={styles.warning}>⚠ {fault.warning}</Text>}
      </Step>

      <Step number={3} title="How do I fix it?">
        <Pressable style={styles.primaryOption} onPress={onGetFixed}>
          <Text style={styles.primaryTitle}>Get it fixed for me ›</Text>
          <Text style={styles.primaryText}>We'll give you a report to show a mechanic.</Text>
        </Pressable>
        <Pressable style={styles.option} onPress={onTryMyself}>
          <Text style={styles.optionTitle}>Try it myself ›</Text>
          <Text style={styles.optionText}>{fault.diyTip || 'See the guides for this problem.'}</Text>
        </Pressable>
      </Step>

      <Pressable style={styles.detailsToggle} onPress={() => setShowDetails(!showDetails)}>
        <Text style={styles.detailsToggleText}>Likely causes and technical details</Text>
        <Text style={styles.detailsToggleText}>{showDetails ? '▲' : '▼'}</Text>
      </Pressable>
      {showDetails &&
        fault.causes.map((cause, i) => (
          <Text key={cause} style={styles.body}>
            {i + 1}. {cause}
          </Text>
        ))}
    </ScrollView>
  );
}

// A numbered step with a title, used for the three questions above.
function Step({ number, title, children }) {
  return (
    <View style={styles.step}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{number}</Text>
      </View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>{title}</Text>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 18 },
  back: { paddingVertical: 8 },
  backText: { fontSize: 16, fontWeight: '500', color: colors.text },
  position: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  code: { fontSize: 14, color: colors.muted, marginTop: -12 },
  step: { flexDirection: 'row', gap: 12 },
  stepNumber: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: colors.dark,
    alignItems: 'center', justifyContent: 'center',
  },
  stepNumberText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  stepContent: { flex: 1, gap: 8 },
  stepTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, color: '#3F3F46', lineHeight: 22 },
  answerCard: { borderRadius: 12, padding: 14 },
  warning: { fontSize: 14, color: colors.urgent, fontWeight: '600' },
  primaryOption: { backgroundColor: colors.accent, borderRadius: 14, padding: 16, gap: 4 },
  primaryTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  primaryText: { color: '#DBEAFE', fontSize: 14 },
  option: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 16, gap: 4 },
  optionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  optionText: { color: colors.muted, fontSize: 14 },
  detailsToggle: {
    flexDirection: 'row', justifyContent: 'space-between',
    borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16, marginTop: 10,
  },
  detailsToggleText: { fontSize: 15, color: colors.muted },
});