// 1. buatlah sebuHah array yang berisi nama-nama yang ada di lab komputer minimal 5
// 2. tampilkan index pertama dan terakhir
// 3. hapus 2 nilai yang ada di tangah array
// 4.rubah nama array ke 3 menjadi kucing
// 5.tambahkan 4 data baru di array tersebut
// 6.buat laporan praktek 13.

// JAWABAN

// 1. buatlah sebuah array yang berisi nama-nama yang ada di lab komputer minimal 5
let labKomputer = ["mouse", "keyboard", "monitor", "speaker","komputer"];

// 2. tampilkan index pertama dan terakhir
console.log("Index pertama:", labKomputer[0]);
console.log("Index terakhir:", labKomputer[labKomputer.length - 1]);

// 3. hapus 2 nilai yang ada di tangah array
labKomputer.splice(2, 2);
console.log("Setelah menghapus 2 nilai di tengah:", labKomputer);

// 4. rubah nama array ke 3 menjadi kucing
labKomputer[2] = "Kucing";
console.log("Setelah merubah nama ke 3 menjadi kucing:", labKomputer);

// 5. tambahkan 4 data baru di array tersebut
labKomputer.push("AC", "proyektor", "lampu", "Printer");
console.log("Setelah menambahkan 4 data baru:", labKomputer);