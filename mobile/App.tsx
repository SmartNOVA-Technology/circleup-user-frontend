import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors, radius, space } from '@circleup/design-tokens';
const circles = ['Personal', 'Group', 'Business'] as const;
export default function App() {
  return <SafeAreaProvider><SafeAreaView style={styles.safe}>
    <StatusBar style="dark" />
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.brandRow}>
          <View style={styles.mark} accessible={false}><View style={styles.dot}/><View style={[styles.dot, styles.raised]}/><View style={styles.dot}/></View>
          <Text style={styles.brand}>CircleUp</Text>
        </View>
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.heading}>Make everyday coordination easier.</Text>
          <Text style={styles.copy}>Bring your plans, tasks and people together in one place.</Text>
          <View style={styles.circles}>{circles.map(circle => <Text key={circle} style={styles.pill}>{circle}</Text>)}</View>
        </View>
        <Text style={styles.note}>Development preview · Account access will be available in the next phase.</Text>
      </View>
    </ScrollView>
  </SafeAreaView></SafeAreaProvider>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: 'center', padding: space.md },
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.lg, padding: space.lg, flexGrow: 1, maxWidth: 640, alignSelf: 'center', width: '100%', minHeight: 480 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  mark: { backgroundColor: colors.primary, width: 44, height: 44, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 2 },
  dot: { borderWidth: 2, borderColor: '#fff', width: 9, height: 9, borderRadius: 9 },
  raised: { transform: [{ translateY: -5 }] },
  brand: { color: colors.primaryDeep, fontSize: 24, fontWeight: '800' },
  content: { flex: 1, justifyContent: 'center', gap: space.md, paddingVertical: space.xl },
  heading: { color: colors.ink, fontSize: 38, fontWeight: '800', letterSpacing: -1.4 },
  copy: { color: colors.muted, fontSize: 18, lineHeight: 28 },
  circles: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.md },
  pill: { color: colors.primaryDeep, fontWeight: '700', fontSize: 14, backgroundColor: colors.accent, borderRadius: radius.pill, overflow: 'hidden', paddingHorizontal: 14, paddingVertical: 10 },
  note: { fontSize: 14, color: colors.muted, lineHeight: 21, borderTopColor: colors.border, borderTopWidth: 1, paddingTop: space.md },
});
