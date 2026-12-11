import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ko } from '../src/i18n/ko';
import { colors } from '../src/theme/colors';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>{ko.welcome.title}</Text>
        <Text style={styles.tagline}>{ko.welcome.tagline}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 24 },
  title: { color: colors.textPrimary, fontSize: 40, fontWeight: '700', textAlign: 'center' },
  tagline: { color: colors.textPrimary, fontSize: 17, textAlign: 'center' },
});
