import * as MediaLibrary from 'expo-media-library';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function PermissionGate({ onGranted }) {
  async function requestPermission() {
    const { status, canAskAgain } =
      await MediaLibrary.requestPermissionsAsync();

    if (status === 'granted') {
      onGranted();
    }
  }

  return (
    <View style={styles.container}>
      {/* App preview */}
      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>Clean your gallery — effortlessly</Text>
        <Text style={styles.previewText}>
          Swipe left to delete, right to keep.
          Small daily clean-ups instead of overwhelming decisions.
        </Text>

        <View style={styles.mockStack}>
          <View style={styles.mockCard} />
          <View style={[styles.mockCard, { top: 6, opacity: 0.7 }]} />
          <View style={[styles.mockCard, { top: 12, opacity: 0.4 }]} />
        </View>
      </View>

      {/* Force permission button */}
      <Pressable style={styles.button} onPress={requestPermission}>
        <Text style={styles.buttonText}>Allow gallery access</Text>
      </Pressable>

      <Text style={styles.helperText}>
        We only access photos & videos so you can decide what stays.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 24,
    justifyContent: 'space-between',
  },
  previewCard: {
    backgroundColor: colors.card,
    borderRadius: 28,
    padding: 24,
  },
  previewTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  previewText: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 14,
  },
  mockStack: {
    marginTop: 24,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockCard: {
    position: 'absolute',
    width: '90%',
    height: 180,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 999,
    padding: 18,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '800',
    color: '#022c22',
    fontSize: 16,
  },
  helperText: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 10,
  },
});
