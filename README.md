# Love Claw Machine

Versi yang sudah dipisahkan pengaturannya agar mudah dikustomisasi.

## Struktur
- `index.html` — permainan claw machine.
- `config.js` — judul, instruksi, daftar hadiah, gambar, pesan, background, dan musik.
- `assets/prizes/` — gambar hadiah.
- `assets/background/` — gambar background area kaca mesin.
- `assets/music/` — file musik.

## Mengubah hadiah dan pesan
Edit `config.js`, lalu ubah properti `name`, `image`, dan `message` pada masing-masing hadiah.

Contoh:
```js
{
  name: "Foto Kita",
  image: "assets/prizes/foto-kita.png",
  message: "Terima kasih sudah menjadi rumah paling nyaman."
}
```

Untuk gambar, masukkan PNG/JPG/WebP ke `assets/prizes/` dan samakan nama/path file dengan nilai `image`. Gambar transparan (PNG) biasanya paling cocok. Jika `image` dikosongkan (`""`), ilustrasi SVG bawaan dipakai.

## Mengubah background
Taruh gambar di `assets/background/`, lalu ubah `backgroundImage` di `config.js`, misalnya:
`backgroundImage: "assets/background/bg-kita.jpg"`
Untuk menonaktifkan, gunakan `backgroundImage: ""`.
Gambar ini menjadi background area kaca mesin.

## Mengubah musik
Taruh file audio yang boleh kamu gunakan di `assets/music/`, lalu atur:
`musicFile: "assets/music/musik-kita.mp3"`
Untuk memakai suara synth bawaan, gunakan `musicFile: ""`. Audio biasanya mulai setelah pengguna berinteraksi dengan halaman karena aturan autoplay browser.

## Upload ke GitHub Pages
1. Buat repository baru, misalnya `love-claw-machine`.
2. Upload **isi** folder project ini ke root repository. Pastikan `index.html` dan `config.js` berada sejajar.
3. Buka Settings → Pages.
4. Pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
5. Tunggu deployment selesai dan buka URL GitHub Pages yang diberikan.

Pastikan aset gambar dan musik milikmu sendiri atau memiliki izin untuk digunakan dan dibagikan.
