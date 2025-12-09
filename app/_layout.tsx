import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme';

export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Clean your gallery' }} />
        <Stack.Screen name="swipe" options={{ title: 'Review' }} />
        <Stack.Screen name="review" options={{ title: 'Confirm delete' }} />
      </Stack>
    </>
  );
}
