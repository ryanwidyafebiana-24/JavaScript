// 1.bilangan ganap
for (let a = 1; a <=10; a++) {
    if(a % 2 === 0) {
        console.log("ini adalah nilai genap" + a);
    }
}
// 2. bilangan ganjil
for (let b = 1; b <=10; b++) {
    if(b % 2 !== 0) {
        console.log("ini adalah nilai ganjil " + b);
    }

}
// 3. perulangan nama teman
let nama = ["Balqis", "Icha", "Putri", "Fany"];
for (let item of nama) {
    console.log("ini adalah nama temanku " + item);
}

// 4. 4 bintang pola kebawah
for (let p = 1; p <= 5; p++) {
    console.log("Ini adalah pola garis bawah", "*")
}

// 5. bintang pola 5 kotak persegi
for (let q = 1; q <= 5; q++) {
    let baris = "";
    for (let w = 1; w <= 10; w++) {
        baris += "*";
    }
    console.log("Ini adalah kotak" , baris);
}

// 6. bintang pola segitiga turun
for (let l = 5; l >= 1; l--) {
    let baris = "";
    for (let k = 1; k <= l; k++) {
        baris += "*";
    }
    console.log( "Ini adalah segitiga" , baris);
}

// 7. bintang segitiga atas 
for (let n = 1; n <= 5; n++) {
    let baris = "";
    for (let m = 1; m <= n; m++) {
        baris +=  "*";
    }
    console.log ( "Ini adalah segitaga atas" , baris); 
}