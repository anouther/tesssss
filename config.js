/*
  LOVE CLAW MACHINE — PENGATURAN
  Edit file ini untuk mengganti judul, hadiah, gambar, pesan, background, dan musik.
*/
window.LOVE_CONFIG = {
  title: "LOVE CLAW MACHINE ♥",
  instruction: "Geser capit, lalu tekan GRAB",
  backgroundImage: "assets/background/machine-bg.jpg", // isi "" jika tidak memakai gambar
  musicFile: "assets/music/your-song.mp3",              // isi "" untuk musik synth bawaan
  prizes: [
    { name: "Teddy Bear", image: "assets/prizes/teddy.png", message: "Seperti teddy ini, aku selalu ingin jadi tempat paling hangat untuk kamu pulang dan bersandar. Peluk jauh dariku ya, sayang." },
    { name: "Boneka Kelinci", image: "assets/prizes/bunny.png", message: "Kamu bikin hari-hariku melompat-lompat bahagia. Terima kasih sudah jadi orang paling lucu dan paling aku sayang." },
    { name: "Love Hati", image: "assets/prizes/heart.png", message: "Hatiku sudah lama ada di tanganmu. Hari ini aku berikan lagi, supaya kamu yakin itu tetap milikmu." },
    { name: "Bunga Cantik", image: "assets/prizes/flower.png", message: "Kamu seperti bunga yang membuat semua di dekatnya ikut mekar. Aku beruntung bisa menjagamu." },
    { name: "Love Letter", image: "assets/prizes/letter.png", message: "Surat kecil untukmu: terima kasih sudah sabar, sudah tertawa bersamaku, dan sudah memilih aku. Aku sayang kamu." },
    { name: "Bintang Kecil", image: "assets/prizes/star.png", message: "Kamu bintang paling terang di hari-hariku. Sejauh apa pun, aku selalu bisa menemukanmu." },
    { name: "Kado Kecil", image: "assets/prizes/gift.png", message: "Hadiah terbaik dalam hidupku sebenarnya kamu. Ini hanya kado kecil dari seseorang yang sayang kamu banget." }
  ]
};
