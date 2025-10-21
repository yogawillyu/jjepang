// src/utils/shuffle.js
export function shuffle(array) {
    const shuffled = [...array]; // buat salinan biar array aslinya gak berubah
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // ambil indeks acak
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // tukar posisi
    }
    return shuffled;
}
