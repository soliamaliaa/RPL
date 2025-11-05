// ✅ logic.js (versi sudah diperbaiki)

// Import koneksi Firebase
import { db } from "./firebase-config.js";

// Import fungsi Firestore langsung dari Firebase SDK
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// === Fungsi Simpan Data ===
async function simpanData() {
  const nim = document.getElementById("nim").value.trim();
  const nama = document.getElementById("nama").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    alert("⚠️ Semua field wajib diisi!");
    return;
  }

  try {
    await addDoc(collection(db, "mahasiswa"), {
      nim,
      nama,
      matkul,
      nilai: Number(nilai),
      tanggalInput: new Date()
    });
    alert("✅ Data berhasil disimpan!");
    document.getElementById("nilaiForm").reset();
  } catch (error) {
    console.error("Gagal menyimpan:", error);
    alert("❌ Gagal menyimpan data. Cek console log.");
  }
}

// === Fungsi Tampilkan Data ===
async function tampilData() {
  const tabelData = document.getElementById("tabelData");
  tabelData.innerHTML = ""; // kosongkan tabel sebelum isi ulang

  try {
    const querySnapshot = await getDocs(collection(db, "mahasiswa"));

    if (querySnapshot.empty) {
      tabelData.innerHTML = `
        <tr>
          <td colspan="4" class="text-center text-muted">Belum ada data</td>
        </tr>`;
      return;
    }

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const row = `
        <tr>
          <td>${data.nim}</td>
          <td>${data.nama}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
        </tr>
      `;
      tabelData.innerHTML += row;
    });
  } catch (error) {
    console.error("Gagal menampilkan data:", error);
    alert("❌ Gagal menampilkan data. Cek console log.");
  }
}

// === Event Listener Tombol ===
document.addEventListener("DOMContentLoaded", () => {
  const btnSimpan = document.getElementById("btnSimpan");
  const btnTampil = document.getElementById("btnTampil");

  if (btnSimpan) btnSimpan.addEventListener("click", simpanData);
  if (btnTampil) btnTampil.addEventListener("click", tampilData);
});
