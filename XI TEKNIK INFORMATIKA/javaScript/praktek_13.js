// struktur data javascript
// struktur adalah cara kita menyampaikanndan mengatur data
// ada dua struktur data di javascript
// 1. array
// 2. object
// array adalah struktur data yang digunakan untuk menyimpan banyak data dalam satu variabel
// contohnya daftar nama, daftar nilai, daftar tugas, dll
// index array dimulai dari 0

// var hewan = ["ayam", "kucing", "kaming"]
// let teman = ["adrian", "bayu", "seto"]

// teman.push("rahmad"); // menambah data di akhir array
// console.log(teman);

// teman.pop(); // menghapus data di akhir array
// console.log(teman);

// teman.splice(1,2) //menghapus tanpa menggunakan lifo
// console.log(teman);

// let angka = [1,2,3,4,5,6,7,8,9,10];
// genap = angka.filter((item)=> { item % 2 == 0; //mencari angka genap filter
// console.log(genap);
// })

// ganjil = angka.filter((item)=> { item % 2 != 0; //mencari angka ganjil filter
// console.log(ganjil);
// })

// metode include dalam javascript
// let buah = ["jambu", "rambutan", "mangga", "nanas", "pinang"]
// var jikaada = buah.includes("manggis") // mencari data dalam array
// buah.push("manggis")
// console.log(jikaada);
// console.log(buah);

// buah.splice(1,2) // menghapus data dalam array
// console.log(buah);
// buah[3] = "kelapa"; //ngubah isi array
// console.log(buah);

let komputer = ["mouse", "keyboard", "monitor", "speaker"];
komputer[1] = "cpu"; //ngubah isi array
console.log(komputer);
