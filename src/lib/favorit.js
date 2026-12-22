import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_FAVORIT = 'daftar-favorit';

export async function muatFavorit() {
  const teks = await AsyncStorage.getItem(KUNCI_FAVORIT);

  if (teks === null) {
    return [];
  }

  return JSON.parse(teks);
}

export async function simpanFavorit(daftarId) {
  await AsyncStorage.setItem(KUNCI_FAVORIT, JSON.stringify(daftarId));
}
