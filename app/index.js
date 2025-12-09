import * as MediaLibrary from 'expo-media-library';
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import PermissionGate from './permission';

const CHUNK_SIZE = 30;

export default function Home() {
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [assets, setAssets] = useState([]);
  const [chunks, setChunks] = useState([]);

  async function checkPermission() {
    const perm = await MediaLibrary.getPermissionsAsync();
    setPermissionGranted(perm.status === 'granted');
    return perm.status === 'granted';
  }

  const loadMedia = useCallback(async () => {
    const ok = await checkPermission();
    if (!ok) return;

    const media = await MediaLibrary.getAssetsAsync({
      mediaType: ['photo', 'video'],
      sortBy: MediaLibrary.SortBy.creationTime,
      first: 500,
    });

    const shuffled = [...media.assets].sort(() => Math.random() - 0.5);
    const chunked = [];

    for (let i = 0; i < shuffled.length; i += CHUNK_SIZE) {
      chunked.push(shuffled.slice(i, i + CHUNK_SIZE));
    }

    setAssets(shuffled);
    setChunks(chunked);
  }, []);

  useEffect(() => {
    checkPermission().then(granted => {
      if (granted) loadMedia();
    });
  }, []);

  // 🔒 HARD BLOCK UI if permission missing
  if (!permissionGranted) {
    return <PermissionGate onGranted={loadMedia} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Small daily cleanups ✨</Text>
      <Text style={styles.subtitle}>
        You have {assets.length} items. Let’s clear some space.
      </Text>

      <FlatList
        data={chunks}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item, index }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/swipe',
                params: { data: JSON.stringify(item) },
              })
            }
          >
            <Text style={styles.badge}>Random {item.length}</Text>
            <Text style={styles.cardTitle}>Batch {index + 1}</Text>
            <Text style={styles.cardSub}>{item.length} items</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 20 },
  title: { color: 'white', fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, marginBottom: 20 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    color: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: { fontSize: 18, fontWeight: '700', marginTop: 8 },
  cardSub: { color: colors.textSecondary },
});
