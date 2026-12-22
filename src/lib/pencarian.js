import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_PENCARIAN = 'kata-kunci-terakhir';

export async function muatKataKunci() {
  const teks = await AsyncStorage.getItem(KUNCI_PENCARIAN);
  return teks ?? '';
}

export async function simpanKataKunci(kataKunci) {
  await AsyncStorage.setItem(KUNCI_PENCARIAN, kataKunci);
}
