import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function TombolFilter({ label, ikon, aktif, onTekan }) {
  const warnaIsi = aktif ? '#FFFFFF' : WARNA.teks;

  return (
    <Pressable style={[styles.tombol, aktif && styles.tombolAktif]} onPress={onTekan}>
      {ikon && <Ionicons name={ikon} size={16} color={warnaIsi} />}

      <Text style={[styles.teks, { color: warnaIsi }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tombol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: WARNA.garis,
    backgroundColor: WARNA.kartu,
  },
  tombolAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teks: {
    fontSize: 14,
    fontWeight: '600',
  },
});
