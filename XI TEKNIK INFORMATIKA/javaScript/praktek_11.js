// perulangan akan membantu kita mengeksekusi kode yang berulang-ulang, berapapun yangkita mau. ada lima macam bentuk perulangan di javascript. secara umum, perulangan ini di bagi dua.
// yaitu: counted loop dan uncounted loop
// counted loop merupakan perulangan yang jelas dan sudah jelas jumlah banyak perulangannya.
// uncounted loop merupakan perulangan yang tidak jals beberapa kali ia harus mengulang
//perulangan counted loop yaitu:
// 1.perulangan for
// 2.perulangan foreach
// 3.perulangan repeat
// (terbatas)
//perulangan yang termasuk dalam uncounted loop yaitu:
// 1.perulangan while
// 2.perulangan do/while
// (tidak terbatas)

//  console.log(1); 
//  console.log(2); 
//  console.log(3); 
//  console.log(4); 
//  console.log(5);

// for (let a = 1; a <=5; a++) {
//     console.log(a);
// }
// perulanagan yang sudah jelas
for (let b = 1; b <=5; b++) {
    console.log("perulangan ke- " + b);
}
// // kita belum tau berapa kali akan mengulang.
// let i = 1;
// while (1 <= 5) {
//     console.log("angka: " +1);
//     1++;
// }
// // kalau mau ngulang terus
// let c = 2;
// while (c >= 1) {
//     console.log("angka: " + c);
//      c++;
// }
// let d= 6;
// do {
//     console.log("angka: " + b);
//      b++;
// } while (b <=6 )
// let e= 6;
// do {
//     console.log("angka: " + e);
//      e++;
// } while (e >=5 )

// let buah = ["apel", "jeruk", "mangga", "nanas", "markisa"];
// for (let item of buah) {
//     console.log("ini adalah buah " + item);
// }

// untuk mengulang properti(key) dari objek

// let siswa = {
//     nama: "budi", umur: 16, jurusan: "RPL" , hobi: "berenang"
//     ,guru: "rara", umur: 19, jurusan: "RPL" , hobi: "nyanyi"};
// for (let key in siswa) {
//     console.log(key + ":" + siswa[key]);
// }


