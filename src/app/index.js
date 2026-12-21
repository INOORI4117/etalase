import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';
import KartuProduk from '@/components/KartuProduk';
import BannerPromo from '@/components/BannerPromo';

export default function Beranda() {
  const [favorit, setFavorit] = useState([]);
  const [kataKunci, setKataKunci] = useState('');

  function ubahFavorit(id) {
    if (favorit.includes(id)) {
      setFavorit(favorit.filter((idFavorit) => idFavorit !== id));
    } else {
      setFavorit([...favorit, id]);
    }
  }

  const produkTampil = DAFTAR_PRODUK.filter((produk) => produk.title.toLowerCase().includes(kataKunci.toLowerCase()));

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>

        <Text style={styles.judul}>Temukan produk favoritmu</Text>

        <BannerPromo judul="Diskon Akhir Pekan" keterangan="Hemat hingga 30% untuk produk pilihan" />

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />

          <TextInput style={styles.inputCari} placeholder="Cari produk..." placeholderTextColor={WARNA.teksRedup} value={kataKunci} onChangeText={setKataKunci} />

          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <Text style={styles.jumlah}>{produkTampil.length} produk ditemukan</Text>
      </View>

      <FlatList
        data={produkTampil}
        keyExtractor={(produk) => produk.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        extraData={favorit}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => <KartuProduk produk={item} favorit={favorit.includes(item.id)} onTekanFavorit={() => ubahFavorit(item.id)} />}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />

            <Text style={styles.judulKosong}>Produk tidak ditemukan</Text>

            <Text style={styles.teksKosong}>Coba kata kunci lain, misalnya "watch" atau "apple".</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: 'space-between',
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
