// api/_zae-tools.js
// Alat yang boleh dipakai Zae AI. Dipakai bersama oleh server (zae-chat.js) dan
// browser (src/lib/zae-agent.ts), jadi cukup diubah di satu tempat.
// Nama file diawali "_" supaya Vercel tidak menjadikannya endpoint sendiri.
//
// Alatnya dijalankan di browser: isinya cuma membaca data yang memang sudah
// tampil di halaman portofolio.

export const ZAE_SECTIONS = [
  "profil",
  "pengalaman",
  "proyek",
  "sertifikat",
  "tools",
  "prompt",
  "kontak",
];

export const ZAE_TOOLS = [
  {
    name: "cari_portofolio",
    description:
      "Cari kata kunci di seluruh isi portofolio Irsya Zaelani (Zae): profil, pengalaman, proyek, sertifikat, tools, prompt, dan kontak. Pakai saat belum tahu informasinya ada di bagian mana.",
    parameters: {
      type: "object",
      properties: {
        kata_kunci: {
          type: "string",
          description: "Satu sampai tiga kata kunci, misalnya 'esp32' atau 'sertifikat ibm'.",
        },
      },
      required: ["kata_kunci"],
    },
  },
  {
    name: "baca_bagian",
    description:
      "Baca satu bagian portofolio secara lengkap. Pakai saat pertanyaannya jelas soal satu bagian, misalnya semua proyek atau riwayat pengalaman.",
    parameters: {
      type: "object",
      properties: {
        bagian: { type: "string", enum: ZAE_SECTIONS, description: "Bagian yang dibaca." },
      },
      required: ["bagian"],
    },
  },
];

// Batas putaran "pakai alat → baca hasil" untuk satu pertanyaan.
export const ZAE_MAX_ROUNDS = 4;
