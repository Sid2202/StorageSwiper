import { Video } from 'expo-av';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { colors } from '../theme';

export default function Swipe() {
  const { data } = useLocalSearchParams();
  const items = JSON.parse(data);
  const [toDelete, setToDelete] = useState([]);

  function renderCard(asset) {
    if (!asset) return null;

    return (
      <View style={styles.card}>
        {asset.mediaType === 'video' ? (
          <Video
            source={{ uri: asset.uri }}
            style={styles.media}
            useNativeControls
            resizeMode="contain"
          />
        ) : (
          <Image source={{ uri: asset.uri }} style={styles.media} />
        )}

        <Text style={styles.meta}>
          {(asset.fileSize / 1024 / 1024).toFixed(2)} MB
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Swiper
        cards={items}
        renderCard={renderCard}
        onSwipedLeft={(i) => setToDelete((p) => [...p, items[i]])}
        backgroundColor="transparent"
        stackSize={3}
        disableTopSwipe
        disableBottomSwipe
      />

      <Pressable
        style={styles.proceed}
        onPress={() =>
          router.push({
            pathname: '/review',
            params: { data: JSON.stringify(toDelete) },
          })
        }
      >
        <Text style={styles.proceedText}>Proceed ({toDelete.length})</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 10,
    height: '75%',
  },
  media: { flex: 1, borderRadius: 16 },
  meta: { color: colors.textSecondary, marginTop: 8 },
  proceed: {
    backgroundColor: colors.accent,
    margin: 20,
    padding: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  proceedText: {
    fontWeight: '800',
    color: '#022c22',
    fontSize: 16,
  },
});
