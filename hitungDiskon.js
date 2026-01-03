// harga makanan
let nasiGoreng = 25000;
let mieGoreng = 22000;
let capcay = 32000;

// display harga makanan di terminal
console.log("Harga Nasi Goreng = Rp. ", nasiGoreng);
console.log("Harga Mie Goreng = Rp. ", mieGoreng);
console.log("Harga Capcap = Rp. ", capcay);

// hitung total harga makanan sebelum diskon
let hargaTotal = mieGoreng + nasiGoreng + capcay;
console.log("Harga Total = Rp. ", hargaTotal);

// display diskon di terminal
let nominalDiskon = 0.10;
console.log("Diskon = ", nominalDiskon, "%");

// harga setelah diskon
let diskon = hargaTotal * nominalDiskon;
let setelahDiskon = hargaTotal - diskon;
console.log("Harga Setelah Diskon = Rp. ", setelahDiskon);

// Uang pembayaran makanan
let uang = 100000;
console.log("Pembayaran = ", uang);

// kembalian uang
console.log("Kembalian = ",uang - setelahDiskon);
