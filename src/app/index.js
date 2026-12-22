import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';
import KartuProduk from '@/components/KartuProduk';
import BannerPromo from '@/components/BannerPromo';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { ambilDaftarProduk } from '@/lib/api';

export default function Beranda() {
  const router = useRouter();

  const [daftarProduk, setDaftarProduk] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [menyegarkan, setMenyegarkan] = useState(false);

  const [favorit, setFavorit] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [kategoriAktif, setKategoriAktif] = useState('semua');
  const [urutTermurah, setUrutTermurah] = useState(false);

  async function muatProduk() {
    setMemuat(true);
    setPesanError('');

    try {
      const data = await ambilDaftarProduk();
      setDaftarProduk(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatProduk();
  }, []);

  async function segarkan() {
    setMenyegarkan(true);

    try {
      const data = await ambilDaftarProduk();
      setDaftarProduk(data);
    } catch (error) {
      Alert.alert('Gagal menyegarkan', error.message);
    } finally {
      setMenyegarkan(false);
    }
  }

  function ubahFavorit(id) {
    if (favorit.includes(id)) {
      setFavorit(favorit.filter((idFavorit) => idFavorit !== id));
    } else {
      setFavorit([...favorit, id]);
    }
  }

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatProduk} />;
  }

  const daftarKategori = ['semua', ...new Set(daftarProduk.map((produk) => produk.category))];

  const produkTampil = daftarProduk.filter((produk) => produk.title.toLowerCase().includes(kataKunci.toLowerCase()) && (kategoriAktif === 'semua' || produk.category === kategoriAktif));

  const produkAkhir = urutTermurah ? [...produkTampil].sort((a, b) => a.price - b.price) : produkTampil;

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

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daftarKategori} contentContainerStyle={styles.isiKategori}>
          {daftarKategori.map((kategori) => (
            <Pressable key={kategori} onPress={() => setKategoriAktif(kategori)} style={[styles.tombolKategori, kategoriAktif === kategori && styles.kategoriAktif]}>
              <Text style={[styles.teksKategori, kategoriAktif === kategori && styles.teksAktif]}>{kategori.split('-').join(' ')}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.barisHasil}>
          <Text style={styles.jumlah}>{produkAkhir.length} produk ditemukan</Text>

          <Pressable onPress={() => setUrutTermurah(!urutTermurah)} style={[styles.tombolUrut, urutTermurah && styles.kategoriAktif]}>
            <Ionicons name="swap-vertical" size={16} color={urutTermurah ? '#FFFFFF' : WARNA.utama} />

            <Text style={[styles.teksUrut, urutTermurah && styles.teksAktif]}>Termurah</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={produkAkhir}
        keyExtractor={(produk) => produk.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        extraData={favorit}
        keyboardShouldPersistTaps="handled"
        refreshing={menyegarkan}
        onRefresh={segarkan}
        renderItem={({ item }) => <KartuProduk produk={item} favorit={favorit.includes(item.id)} onTekan={() => router.push(`/produk/${item.id}`)} onTekanFavorit={() => ubahFavorit(item.id)} />}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />

            <Text style={styles.judulKosong}>Produk tidak ditemukan</Text>

            <Text style={styles.teksKosong}>Coba kata kunci atau kategori lain.</Text>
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
  daftarKategori: {
    marginTop: 12,
    flexGrow: 0,
  },
  isiKategori: {
    gap: 8,
  },
  tombolKategori: {
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  kategoriAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksKategori: {
    fontSize: 13,
    color: WARNA.teks,
    textTransform: 'capitalize',
  },
  teksAktif: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  barisHasil: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  teksUrut: {
    fontSize: 13,
    color: WARNA.utama,
    fontWeight: '600',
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
