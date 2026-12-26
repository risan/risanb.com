---
languageCode: id
title: Tutorial PHP untuk Pemula
date: 2018-04-27T10:00:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Tutorial PHP dari nol dalam 12 bagian, sudah diperbarui untuk PHP 8.5. Mulai dari instalasi, tipe data, percabangan, perulangan, fungsi, hingga array."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
featured: true
---
PHP—akronim rekursif dari *PHP: Hypertext Preprocessor*—merupakan bahasa pemrograman untuk web yang mulanya dikembangkan oleh Rasmus Lerdorf pada tahun 1994. PHP berjalan di sisi server (peladen) dan umumnya digunakan untuk membuat aplikasi berbasis web yang dinamis.

Meski sintaksis dan fiturnya kadang dikritik oleh *programmer* lain, PHP tetap populer dan banyak digunakan di internet. [WordPress](https://github.com/WordPress/WordPress) dan [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:FAQ/Technical#What_software_is_used_to_run_Wikipedia?) masih setia dengan bahasa yang sudah berumur lebih dari tiga dekade ini. PHP pun kerap menjadi pilihan pertama untuk para pemula yang ingin belajar pemrograman.

Tutorial ini diperuntukkan untuk pemula yang ingin belajar PHP serta dasar-dasar pemrograman. Apakah kamu siap menjadi pengembang PHP yang andal?

![I'm Ready](ready.gif)

Tutorial ini dibagi ke dalam 12 bagian. Jika kamu benar-benar baru, bacalah secara berurutan karena setiap bagian menggunakan materi dari bagian sebelumnya. Semua contoh kodenya diuji dengan PHP 8.5.

Sepanjang tutorial ini kita akan menemui sejumlah kotak dengan emoji seperti berikut:

* ⚠️ **Peringatan**: Berisi peringatan penting seputar keamanan, performa, dan potensi *bug*.
* 💡 **Informasi**: Berisi informasi tambahan seputar topik yang tengah dibahas.
* 👍🏻 **Tips & Trick**: Berisi tips dan trik yang berguna dalam membantu pekerjaan *programming* sehari-hari.
* 🎨 **Clean Code**: Berisi panduan penulisan kode yang baik.
* 📘 **Dokumentasi**: Berisi tautan ke dokumentasi atau artikel lain yang membahas lebih dalam suatu topik.

## Cara Menginstal dan Menjalankan PHP

Tulis Hello World pertamamu, instal PHP 8.5 di macOS, Ubuntu, atau Windows, lalu jalankan file PHP lewat terminal dan web server.

**[Baca bagian 1](/posts/cara-menginstal-php/)**

* <span id="hello-world"></span>[Hello World](/posts/cara-menginstal-php/#hello-world)
* <span id="menginstal-php"></span>[Menginstal PHP](/posts/cara-menginstal-php/#menginstal-php)
    * <span id="menginstal-php-di-macos"></span><span id="menginstal-homebrew"></span><span id="memperbarui-homebrew"></span><span id="menginstal-php-dengan-homebrew"></span>[Menginstal PHP di macOS](/posts/cara-menginstal-php/#menginstal-php-di-macos)
    * <span id="menginstal-php-di-ubuntu"></span>[Menginstal PHP di Ubuntu](/posts/cara-menginstal-php/#menginstal-php-di-ubuntu)
    * <span id="menginstal-php-di-windows"></span><span id="xampp"></span><span id="laragon"></span><span id="aplikasi-alternatif-lainnya"></span>[Menginstal PHP di Windows](/posts/cara-menginstal-php/#menginstal-php-di-windows)
* <span id="memilih-text-editor"></span>[Memilih Text Editor](/posts/cara-menginstal-php/#memilih-text-editor)
    * <span id="sublime-text"></span>[Sublime Text](/posts/cara-menginstal-php/#sublime-text)
    * <span id="visual-studio-code"></span>[Visual Studio Code](/posts/cara-menginstal-php/#visual-studio-code)
* <span id="hello-again-world"></span>[Hello Again, World](/posts/cara-menginstal-php/#hello-again-world)
    * <span id="php-interactive-shell"></span>[PHP Interactive Shell](/posts/cara-menginstal-php/#php-interactive-shell)
    * <span id="menyimpan-kode-php-dalam-file"></span><span id="php-tags"></span><span id="lupakan-tag-penutup"></span>[Menyimpan Kode PHP dalam File](/posts/cara-menginstal-php/#menyimpan-kode-php-dalam-file)
    * <span id="menjalankan-file-php-dengan-command-line"></span>[Menjalankan file PHP dengan Command Line](/posts/cara-menginstal-php/#menjalankan-file-php-dengan-command-line)
    * <span id="menjalankan-file-php-dengan-web-server"></span><span id="latihan-membuat-file-php"></span><span id="rangkuman-membuat-file-php"></span>[Menjalankan file PHP dengan Web Server](/posts/cara-menginstal-php/#menjalankan-file-php-dengan-web-server)

## Syntax Dasar, Variable, dan Konstanta PHP

<span id="️-nama-variable-case-sensitive"></span><span id="️️-gunakan-nama-variable-yang-deskriptif"></span>Pelajari cara menulis komentar, aturan penamaan dan cakupan variable, serta cara mendeklarasikan konstanta dalam PHP.

**[Baca bagian 2](/posts/variable-dan-konstanta-php/)**

* <span id="pengetahuan-dasar-syntax-php"></span>[Pengetahuan Dasar Syntax PHP](/posts/variable-dan-konstanta-php/#pengetahuan-dasar-syntax-php)
    * <span id="komentar-dalam-php"></span>[Komentar dalam PHP](/posts/variable-dan-konstanta-php/#komentar-dalam-php)
    * <span id="php-itu-case-insensitive-tapi"></span><span id="latihan-dasar-syntax-php"></span><span id="rangkuman-komentar-dan-case-sensitivity-dalam-php"></span>[PHP itu Case Insensitive, Tapi](/posts/variable-dan-konstanta-php/#php-itu-case-insensitive-tapi)
* <span id="variable-dalam-php"></span>[Variable dalam PHP](/posts/variable-dan-konstanta-php/#variable-dalam-php)
    * <span id="menuliskan-nama-variable"></span><span id="-camel-case-vs-snake-case"></span>[Menuliskan Nama Variable](/posts/variable-dan-konstanta-php/#menuliskan-nama-variable)
    * <span id="mencetak-nilai-variable"></span><span id="kutip-tunggal-vs-kutip-ganda"></span>[Mencetak Nilai Variable](/posts/variable-dan-konstanta-php/#mencetak-nilai-variable)
    * <span id="variable-scope"></span><span id="local-scope"></span><span id="global-scope"></span>[Variable Scope](/posts/variable-dan-konstanta-php/#variable-scope)
    * <span id="superglobals"></span><span id="latihan-variable"></span><span id="rangkuman-variable"></span>[Superglobals](/posts/variable-dan-konstanta-php/#superglobals)
* <span id="konstanta-dalam-php"></span>[Konstanta dalam PHP](/posts/variable-dan-konstanta-php/#konstanta-dalam-php)
    * <span id="cakupan-konstanta"></span>[Cakupan Konstanta](/posts/variable-dan-konstanta-php/#cakupan-konstanta)
    * <span id="tipe-data-untuk-konstanta"></span>[Tipe Data untuk Konstanta](/posts/variable-dan-konstanta-php/#tipe-data-untuk-konstanta)
    * <span id="case-sensitivity-pada-konstanta"></span>[Case-Sensitivity pada Konstanta](/posts/variable-dan-konstanta-php/#case-sensitivity-pada-konstanta)
    * <span id="predefined--magic-constants"></span><span id="latihan-konstanta"></span><span id="rangkuman-konstanta"></span>[Predefined & Magic Constants](/posts/variable-dan-konstanta-php/#predefined--magic-constants)

## Tipe Data dalam PHP

Kenali tipe data dalam PHP: boolean, integer, float, string, array, objek, hingga null. Juga cara kerja type juggling dan type casting.

**[Baca bagian 3](/posts/tipe-data-php/)**

* <span id="tipe-data-skalar"></span><span id="boolean"></span><span id="integer"></span><span id="float"></span><span id="string"></span>[Tipe Data Skalar](/posts/tipe-data-php/#tipe-data-skalar)
* <span id="tipe-data-compound"></span><span id="array"></span><span id="object"></span><span id="callable"></span><span id="iterable"></span>[Tipe Data Compound](/posts/tipe-data-php/#tipe-data-compound)
* <span id="tipe-data-spesial"></span><span id="resource"></span><span id="null"></span>[Tipe Data Spesial](/posts/tipe-data-php/#tipe-data-spesial)
* <span id="tipe-data-pseudo"></span>[Tipe Data Pseudo](/posts/tipe-data-php/#tipe-data-pseudo)
* <span id="type-juggling"></span>[Type Juggling](/posts/tipe-data-php/#type-juggling)
* <span id="type-casting"></span><span id="latihan-tipe-data"></span><span id="rangkuman-tipe-data"></span>[Type Casting](/posts/tipe-data-php/#type-casting)

## Operator dalam PHP

<span id="operator"></span>Pelajari operator aritmetika, assignment, perbandingan, logika, ternary, hingga null coalescing dalam PHP, lengkap dengan contohnya.

**[Baca bagian 4](/posts/operator-php/)**

* <span id="operator-aritmetika"></span>[Operator Aritmetika](/posts/operator-php/#operator-aritmetika)
* <span id="operator-assignment"></span>[Operator Assignment](/posts/operator-php/#operator-assignment)
* <span id="operator-increment--decrement"></span>[Operator Increment & Decrement](/posts/operator-php/#operator-increment--decrement)
* <span id="operator-bitwise"></span>[Operator Bitwise](/posts/operator-php/#operator-bitwise)
* <span id="operator-perbandingan"></span>[Operator Perbandingan](/posts/operator-php/#operator-perbandingan)
* <span id="operator-logika"></span>[Operator Logika](/posts/operator-php/#operator-logika)
* <span id="operator-ternary"></span>[Operator Ternary](/posts/operator-php/#operator-ternary)
* <span id="null-coalescing-operator"></span>[Null Coalescing Operator](/posts/operator-php/#null-coalescing-operator)
* <span id="operator-string"></span>[Operator String](/posts/operator-php/#operator-string)
* <span id="operator-array"></span>[Operator Array](/posts/operator-php/#operator-array)
* <span id="operator-tipe"></span>[Operator Tipe](/posts/operator-php/#operator-tipe)
* <span id="error-control-operator"></span>[Error Control Operator](/posts/operator-php/#error-control-operator)
* <span id="execution-operator"></span>[Execution Operator](/posts/operator-php/#execution-operator)
* [Operator Pipe](/posts/operator-php/#operator-pipe)
* <span id="prioritas-operator"></span><span id="latihan-menggunakan-operator"></span><span id="rangkuman-operator-dalam-php"></span>[Prioritas Operator](/posts/operator-php/#prioritas-operator)

## Percabangan PHP: If, Switch, dan Match

Belajar menentukan alur program PHP dengan if, elseif, else, switch, dan match. Kapan masing-masing sebaiknya digunakan?

**[Baca bagian 5](/posts/percabangan-php/)**

* <span id="percabangan-dengan-if-elseif-dan-else"></span>[Percabangan dengan If Elseif dan Else](/posts/percabangan-php/#percabangan-dengan-if-elseif-dan-else)
    * <span id="keyword-if"></span>[Keyword If](/posts/percabangan-php/#keyword-if)
    * <span id="yoda-condition"></span>[Yoda Condition](/posts/percabangan-php/#yoda-condition)
    * <span id="keyword-else"></span>[Keyword Else](/posts/percabangan-php/#keyword-else)
    * <span id="keyword-elseif"></span>[Keyword Elseif](/posts/percabangan-php/#keyword-elseif)
    * <span id="gaya-lain-penulisan-if-elseif-dan-else"></span>[Gaya Lain Penulisan If Elseif dan Else](/posts/percabangan-php/#gaya-lain-penulisan-if-elseif-dan-else)
    * <span id="type-juggling-diterapkan-pada-kondisi"></span><span id="latihan-percabangan-dengan-if-else-dan-elseif"></span><span id="rangkuman-if-elseif-dan-else"></span>[Type Juggling diterapkan Pada Kondisi](/posts/percabangan-php/#type-juggling-diterapkan-pada-kondisi)
* <span id="percabangan-dengan-switch"></span>[Percabangan dengan Switch](/posts/percabangan-php/#percabangan-dengan-switch)
    * <span id="keyword-break-dalam-switch"></span>[Keyword Break dalam Switch](/posts/percabangan-php/#keyword-break-dalam-switch)
    * <span id="keyword-default-dalam-switch"></span>[Keyword Default dalam Switch](/posts/percabangan-php/#keyword-default-dalam-switch)
    * <span id="keterbatasan-switch"></span><span id="latihan-percabangan-switch"></span><span id="rangkuman-percabangan-switch"></span>[Keterbatasan Switch](/posts/percabangan-php/#keterbatasan-switch)
* [Percabangan dengan Match](/posts/percabangan-php/#percabangan-dengan-match)
    * [Keyword Default dalam Match](/posts/percabangan-php/#keyword-default-dalam-match)
    * [Match dengan Kondisi](/posts/percabangan-php/#match-dengan-kondisi)

## Perulangan PHP: While, For, dan Foreach

Belajar mengulang kode dalam PHP dengan while, do-while, for, dan foreach, termasuk cara menggunakan break dan continue.

**[Baca bagian 6](/posts/perulangan-php/)**

* <span id="perulangan-dengan-while"></span>[Perulangan dengan While](/posts/perulangan-php/#perulangan-dengan-while)
    * <span id="infinite-loop-pada-perulangan-while"></span>[Infinite Loop pada Perulangan While](/posts/perulangan-php/#infinite-loop-pada-perulangan-while)
    * <span id="keyword-break-pada-perulangan-while"></span>[Keyword Break pada Perulangan While](/posts/perulangan-php/#keyword-break-pada-perulangan-while)
    * <span id="keyword-continue-pada-perulangan-while"></span>[Keyword Continue pada Perulangan While](/posts/perulangan-php/#keyword-continue-pada-perulangan-while)
    * <span id="gaya-lain-penulisan-perulangan-while"></span>[Gaya Lain Penulisan Perulangan While](/posts/perulangan-php/#gaya-lain-penulisan-perulangan-while)
    * <span id="type-juggling-pada-perulangan-while"></span><span id="latihan-perulangan-while"></span><span id="rangkuman-perulangan-while"></span>[Type Juggling pada Perulangan While](/posts/perulangan-php/#type-juggling-pada-perulangan-while)
* <span id="perulangan-do-while"></span>[Perulangan Do-While](/posts/perulangan-php/#perulangan-do-while)
    * <span id="infinite-loop-pada-perulangan-do-while"></span>[Infinite Loop pada Perulangan Do-While](/posts/perulangan-php/#infinite-loop-pada-perulangan-do-while)
    * <span id="keyword-break-pada-perulangan-do-while"></span>[Keyword Break pada Perulangan Do-While](/posts/perulangan-php/#keyword-break-pada-perulangan-do-while)
    * <span id="keyword-continue-pada-perulangan-do-while"></span><span id="latihan-perulangan-do-while"></span><span id="rangkuman-perulangan-do-while"></span>[Keyword Continue pada Perulangan Do-While](/posts/perulangan-php/#keyword-continue-pada-perulangan-do-while)
* <span id="perulangan-dengan-for"></span>[Perulangan dengan For](/posts/perulangan-php/#perulangan-dengan-for)
    * <span id="keyword-break-pada-perulangan-for"></span>[Keyword Break pada Perulangan For](/posts/perulangan-php/#keyword-break-pada-perulangan-for)
    * <span id="keyword-continue-pada-perulangan-for"></span>[Keyword Continue pada Perulangan For](/posts/perulangan-php/#keyword-continue-pada-perulangan-for)
    * <span id="gaya-lain-penulisan-perulangan-for"></span>[Gaya Lain Penulisan Perulangan For](/posts/perulangan-php/#gaya-lain-penulisan-perulangan-for)
    * <span id="tiga-ekspresi-dalam-perulangan-for-bersifat-opsional"></span><span id="latihan-perulangan-for"></span><span id="rangkuman-perulangan-for"></span>[Tiga Ekspresi dalam Perulangan For Bersifat Opsional](/posts/perulangan-php/#tiga-ekspresi-dalam-perulangan-for-bersifat-opsional)
* [Perulangan dengan Foreach](/posts/perulangan-php/#perulangan-dengan-foreach)

## Fungsi dalam PHP: Parameter dan Argumen

<span id="fungsi-dalam-php"></span>Belajar membuat fungsi dalam PHP: aturan penulisan, parameter, nilai default, named argument, fungsi variadic, dan passing by reference.

**[Baca bagian 7](/posts/fungsi-php/)**

* <span id="memanggil-fungsi"></span>[Memanggil Fungsi](/posts/fungsi-php/#memanggil-fungsi)
* <span id="aturan-penulisan-fungsi"></span><span id="nama-fungsi-bersifat-case-insensitive"></span><span id="panduan-penulisan-deklarasi-fungsi"></span><span id="tidak-boleh-menggunakan-nama-fungsi-yang-sama"></span><span id="gunakan-nama-fungsi-yang-deskriptif"></span>[Aturan Penulisan Fungsi](/posts/fungsi-php/#aturan-penulisan-fungsi)
* <span id="konsep-code-reuse"></span>[Konsep Code Reuse](/posts/fungsi-php/#konsep-code-reuse)
* <span id="fungsi-dengan-parameter"></span><span id="fungsi-dengan-beberapa-parameter"></span>[Fungsi dengan Parameter](/posts/fungsi-php/#fungsi-dengan-parameter)
* <span id="fungsi-variadic"></span><span id="parameter-fungsi-variadic-dengan-parameter-lainnya"></span><span id="fungsi-variadic-untuk-versi-php-lama"></span>[Fungsi Variadic](/posts/fungsi-php/#fungsi-variadic)
* <span id="nilai-default-argumen-pada-fungsi"></span><span id="nilai-default-harus-berupa-ekspresi-konstan"></span><span id="parameter-dengan-nilai-default-harus-ditempatkan-diakhir"></span>[Nilai Default Argumen pada Fungsi](/posts/fungsi-php/#nilai-default-argumen-pada-fungsi)
* [Named Argument](/posts/fungsi-php/#named-argument)
* <span id="passing-by-value-vs-passing-by-reference"></span><span id="argumen-berupa-objek-diberikan-dengan-cara-passing-by-reference"></span>[Passing by Value vs Passing by Reference](/posts/fungsi-php/#passing-by-value-vs-passing-by-reference)

## Nilai Kembalian dan Tipe Data Fungsi PHP

Belajar mengembalikan nilai dari fungsi PHP dan mendeklarasikan tipe datanya: nullable, union type, void, dan mode strict typing.

**[Baca bagian 8](/posts/tipe-data-fungsi-php/)**

* <span id="fungsi-dengan-nilai-kembalian"></span><span id="fungsi-dengan-nilai-kembalian-null"></span>[Fungsi dengan Nilai Kembalian](/posts/tipe-data-fungsi-php/#fungsi-dengan-nilai-kembalian)
* <span id="deklarasi-tipe-data-pada-parameter-fungsi"></span>[Deklarasi Tipe Data pada Parameter Fungsi](/posts/tipe-data-fungsi-php/#deklarasi-tipe-data-pada-parameter-fungsi)
* <span id="konversi-tipe-data-pada-pemberian-argumen"></span><span id="mencegah-konversi-tipe-data-skalar-dengan-mode-strict-typing"></span>[Konversi Tipe Data pada Pemberian Argumen](/posts/tipe-data-fungsi-php/#konversi-tipe-data-pada-pemberian-argumen)
* <span id="deklarasi-tipe-data-pada-kembalian-fungsi"></span><span id="fungsi-dengan-kembalian-void"></span>[Deklarasi Tipe Data pada Kembalian Fungsi](/posts/tipe-data-fungsi-php/#deklarasi-tipe-data-pada-kembalian-fungsi)
* <span id="konversi-tipe-data-pada-kembalian-fungsi"></span><span id="mencegak-konversi-nilai-kembalian-dengan-mode-strict-typing"></span><span id="latihan-fungsi"></span><span id="rangkuman-fungsi"></span>[Konversi Tipe Data pada Kembalian Fungsi](/posts/tipe-data-fungsi-php/#konversi-tipe-data-pada-kembalian-fungsi)

## Anonymous Function dan Closure dalam PHP

<span id="anonymous-function-lambda-dan-closure"></span>Pahami perbedaan anonymous function, lambda, dan closure dalam PHP. Juga arrow function serta pipe operator yang baru di PHP 8.5.

**[Baca bagian 9](/posts/closure-php/)**

* <span id="anonymous-function"></span>[Anonymous Function](/posts/closure-php/#anonymous-function)
* <span id="anonymous-function-dengan-argumen"></span>[Anonymous Function dengan Argumen](/posts/closure-php/#anonymous-function-dengan-argumen)
* <span id="kegunaan-anonymous-function"></span>[Kegunaan Anonymous Function](/posts/closure-php/#kegunaan-anonymous-function)
* [Arrow Function](/posts/closure-php/#arrow-function)
* <span id="lambda"></span>[Lambda](/posts/closure-php/#lambda)
* <span id="closure"></span>[Closure](/posts/closure-php/#closure)
* <span id="latihan-closure"></span><span id="rangkuman-closure"></span>[Pipe Operator](/posts/closure-php/#pipe-operator)

## Include dan Require dalam PHP

<span id="menyertakan-kode-dari-file-lain"></span>Belajar menyertakan kode dari file PHP lain dengan include, include_once, require, dan require_once, serta perbedaan di antara keempatnya.

**[Baca bagian 10](/posts/include-dan-require-php/)**

* <span id="menggunakan-include_once"></span>[Menggunakan include_once](/posts/include-dan-require-php/#menggunakan-include_once)
* <span id="menggunakan-require"></span>[Menggunakan require](/posts/include-dan-require-php/#menggunakan-require)
* <span id="menggunakan-require_once"></span><span id="rangkuman-menyertakan-kode-dari-file-lain"></span>[Menggunakan require_once](/posts/include-dan-require-php/#menggunakan-require_once)

## Bekerja dengan String dalam PHP

<span id="bekerja-dengan-string"></span>Kumpulan fungsi string PHP yang paling sering digunakan: strlen, trim, substr, str_contains, str_replace, sprintf, explode, dan implode.

**[Baca bagian 11](/posts/fungsi-string-php/)**

* <span id="menghitung-jumlah-karakter-dalam-string"></span>[Menghitung Jumlah Karakter dalam String](/posts/fungsi-string-php/#menghitung-jumlah-karakter-dalam-string)
* <span id="mengubah-string-ke-huruf-kecil-atau-besar"></span>[Mengubah String ke Huruf Kecil atau Besar](/posts/fungsi-string-php/#mengubah-string-ke-huruf-kecil-atau-besar)
* <span id="menghapus-spasi-dari-awal-dan-akhir-string"></span>[Menghapus Spasi dari Awal dan Akhir String](/posts/fungsi-string-php/#menghapus-spasi-dari-awal-dan-akhir-string)
* <span id="mengulang-string"></span>[Mengulang String](/posts/fungsi-string-php/#mengulang-string)
* <span id="mengambil-bagian-dari-string"></span>[Mengambil Bagian dari String](/posts/fungsi-string-php/#mengambil-bagian-dari-string)
* [Mengecek Isi String](/posts/fungsi-string-php/#mengecek-isi-string)
* <span id="mencari-string"></span>[Mencari String](/posts/fungsi-string-php/#mencari-string)
* <span id="mengganti-bagian-dari-string"></span>[Mengganti Bagian dari String](/posts/fungsi-string-php/#mengganti-bagian-dari-string)
* <span id="membuat-string-dengan-format-tertentu"></span>[Membuat String dengan Format Tertentu](/posts/fungsi-string-php/#membuat-string-dengan-format-tertentu)
* <span id="memecah-string-ke-dalam-array"></span>[Memecah String ke Dalam Array](/posts/fungsi-string-php/#memecah-string-ke-dalam-array)
* <span id="menggabungkan-array-menjadi-string"></span>[Menggabungkan Array Menjadi String](/posts/fungsi-string-php/#menggabungkan-array-menjadi-string)
* <span id="mengubah-baris-baru-menjadi-tag-br"></span>[Mengubah Baris Baru menjadi Tag br](/posts/fungsi-string-php/#mengubah-baris-baru-menjadi-tag-br)
* <span id="membalikan-sebuah-string"></span>[Membalikkan Sebuah String](/posts/fungsi-string-php/#membalikkan-sebuah-string)

## Bekerja dengan Array dalam PHP

<span id="bekerja-dengan-array"></span>Belajar mengakses, menambah, mengubah, menghapus, dan menggabungkan array dalam PHP, hingga array_map, array_filter, dan array_reduce.

**[Baca bagian 12](/posts/array-php/)**

* <span id="key-dan-value-dalam-array"></span>[Key dan Value dalam Array](/posts/array-php/#key-dan-value-dalam-array)
* <span id="mengecek-apakah-key-tersedia-dalam-array"></span>[Mengecek Apakah Key Tersedia dalam Array](/posts/array-php/#mengecek-apakah-key-tersedia-dalam-array)
* <span id="mengakses-elemen-array"></span>[Mengakses Elemen Array](/posts/array-php/#mengakses-elemen-array)
* <span id="array-multidimensi"></span>[Array Multidimensi](/posts/array-php/#array-multidimensi)
* <span id="menghitung-jumlah-elemen-dalam-array"></span>[Menghitung Jumlah Elemen dalam Array](/posts/array-php/#menghitung-jumlah-elemen-dalam-array)
* <span id="perulangan-dengan-array"></span>[Perulangan dengan Array](/posts/array-php/#perulangan-dengan-array)
* <span id="menambahkan-elemen-pada-array"></span><span id="menggunakan-kurung-siku-"></span><span id="menambahkan-elemen-baru-di-akhir-dengan-array_push"></span><span id="menambahkan-elemen-baru-di-awal-dengan-array_unshift"></span>[Menambahkan Elemen pada Array](/posts/array-php/#menambahkan-elemen-pada-array)
* <span id="mengubah-elemen-array"></span><span id="mengubah-elemen-array-dengan-menggunakan-key-nya"></span><span id="mengganti-elemen-array-dengan-array_replace"></span><span id="mengubah-elemen-array-dengan-array_splice"></span>[Mengubah Elemen Array](/posts/array-php/#mengubah-elemen-array)
* <span id="menghapus-elemen-array"></span><span id="menggunakan-fungsi-unset"></span><span id="menghapus-elemen-terakhir-dari-array-dengan-array_pop"></span><span id="menghapus-elemen-pertama-dari-array-dengan-array_shift"></span><span id="menghapus-dengan-array_splice"></span>[Menghapus Elemen Array](/posts/array-php/#menghapus-elemen-array)
* <span id="menggabungkan-array"></span><span id="menggunakan-operator-union"></span><span id="menggabungkan-array-dengan-array_merge"></span>[Menggabungkan Array](/posts/array-php/#menggabungkan-array)
* [Mencari Elemen dalam Array](/posts/array-php/#mencari-elemen-dalam-array)
* <span id="menggunakan-array_map"></span>[Menggunakan array_map](/posts/array-php/#menggunakan-array_map)
* <span id="menggunakan-array_filter"></span>[Menggunakan array_filter](/posts/array-php/#menggunakan-array_filter)
* <span id="menggunakan-array_reduce"></span>[Menggunakan array_reduce](/posts/array-php/#menggunakan-array_reduce)
* <span id="penutup"></span>[Penutup](/posts/array-php/#penutup)

## Apa yang Berubah pada Pembaruan Ini?

Tutorial ini pertama kali ditulis pada tahun 2018 untuk PHP 7.2. Pada Desember 2026, seluruh isinya diperiksa dan diperbarui untuk PHP 8.5. Berikut perubahan yang paling penting:

* Perbandingan angka dan *string* dengan `==` [memiliki aturan baru](/posts/operator-php/#operator-perbandingan).
* Operasi aritmetika pada *string* yang bukan angka kini menghasilkan [`TypeError`](/posts/tipe-data-php/#type-juggling).
* Pesan-pesan kesalahan pada contoh kode mengikuti PHP 8.5.
* Materi baru: [`match`](/posts/percabangan-php/#percabangan-dengan-match), [*named argument*](/posts/fungsi-php/#named-argument), [*union type*](/posts/tipe-data-fungsi-php/#nullable-dan-union-type), [*arrow function*](/posts/closure-php/#arrow-function), [*pipe operator*](/posts/closure-php/#pipe-operator), serta sejumlah fungsi *string* dan *array* yang baru.

## Kredit Gambar

- I'm Ready by Spongebob Squarepants dari [Giphy](https://giphy.com/gifs/spongebob-season-4-spongebob-squarepants-l1Aswx03WbLDf9kYw).
- Using VIM for Two Years dari [I Am Developer](https://x.com/iamdevloper)
- Forget Men in Black dari [Giphy](https://giphy.com/gifs/men-in-black-memory-no-worries-374pcIBVEGb6g)
- Adventure Time Congratulations dari [Giphy](https://giphy.com/gifs/adventure-time-cartoons-confetti-9sVS967nejlqU)
- Comment is Not Necessary dari Giphy
- Descriptive Variable name dari me.me
- Rick Astley Dancing dari [Giphy](https://giphy.com/gifs/life-gets-down-olAik8MhYOB9K)
- Why Do You Use Strict Comparison? dari [Geek and Poke](https://web.archive.org/web/20201112030041/http://geek-and-poke.com/geekandpoke/2014/6/21/e0mcwcv374xge3ogtv5wr1yzdfs5zp) dengan sedikit perubahan.
- AI Inside dari [CommitStrip](https://www.commitstrip.com/en/2017/06/07/ai-inside/)
- Do Or Do Not, There is No Try dari [Giphy](https://giphy.com/gifs/star-wars-yoda-the-empire-strikes-back-pvDp7Ewpzt0o8).
- While Loop Comic dari [SMBC](https://www.smbc-comics.com/?id=2656)
- Arrays Start at One dari [r/ProgrammerHumor](https://www.reddit.com/r/ProgrammerHumor/comments/6r60pl/array_jokes_exceeded_supported_range/)
