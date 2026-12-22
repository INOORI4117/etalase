import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WARNA } from '@/constants/warna'; // Layout utama: mengatur navigasi dan tampilan header semua layar. // File ini dibahas lebih dalam di Pertemuan 3.
export default function LayoutUtama() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: WARNA.latar },
          headerShadowVisible: false,
          headerTintColor: WARNA.teks,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: WARNA.latar },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Etalase' }} />
        <Stack.Screen name="produk/[id]" options={{ title: 'Detail Produk' }} />
      </Stack>
    </>
  );
}
