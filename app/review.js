import * as MediaLibrary from 'expo-media-library';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function Review() {
  const { data } = useLocalSearchParams();
  const items = JSON.parse(data);

  async function deleteForever() {
    try {
      await MediaLibrary.deleteAssetsAsync(items.map(i => i.id));
      Alert.alert('Done', `${items.length} items deleted`);
      router.replace('/');
    } catch (e) {
      Alert.alert('Error', 'Could not delete items: ' + e.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delete {items.length} items?</Text>

      <FlatList
        horizontal
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.uri }} style={styles.thumb} />
        )}
      />

      <Pressable style={styles.delete} onPress={deleteForever}>
        <Text style={styles.deleteText}>Delete forever</Text>
      </Pressable>

      <Pressable style={styles.later} onPress={() => router.replace('/')}>
        <Text style={styles.laterText}>Decide later</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 20 },
  title: { color: 'white', fontSize: 20, fontWeight: '800' },
  thumb: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 8,
    marginTop: 16,
  },
  delete: {
    backgroundColor: colors.danger,
    padding: 16,
    borderRadius: 999,
    marginTop: 30,
    alignItems: 'center',
  },
  deleteText: { color: 'white', fontWeight: '800' },
  later: {
    marginTop: 14,
    alignItems: 'center',
  },
  laterText: { color: colors.textSecondary },
});
