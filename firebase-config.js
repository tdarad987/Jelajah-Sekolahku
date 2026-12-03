import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.querySelector("#laporan-form");
const statusMessage = document.querySelector("#status");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusMessage.classList.remove("error");
  statusMessage.textContent = "Mengirim laporan...";
  submitButton.disabled = true;

  const laporan = {
    nama: document.querySelector("#nama").value.trim(),
    lokasi: document.querySelector("#lokasi").value,
    jenis: document.querySelector("#jenis").value,
    deskripsi: document.querySelector("#deskripsi").value.trim(),
    createdAt: serverTimestamp()
  };

  try {
    await addDoc(collection(db, "laporan"), laporan);
    form.reset();
    statusMessage.textContent = "Laporan berhasil dikirim. Terima kasih!";
  } catch (error) {
    console.error("Gagal menyimpan laporan:", error);
    statusMessage.classList.add("error");
    statusMessage.textContent = "Gagal mengirim laporan. Coba lagi beberapa saat.";
  } finally {
    submitButton.disabled = false;
  }
});
