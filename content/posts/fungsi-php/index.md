---
languageCode: id
title: "Fungsi dalam PHP: Parameter dan Argumen"
date: 2018-04-27T10:07:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar membuat fungsi dalam PHP: aturan penulisan, parameter, nilai default, named argument, fungsi variadic, dan passing by reference."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian ini kita akan belajar membuat fungsi: aturan penulisannya, cara memberinya argumen, hingga menentukan nilai *default*.

*Ini adalah bagian 7 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

*Function* atau fungsi merupakan salah satu konsep yang sangat penting untuk kita pahami. Fungsi digunakan untuk mengelompokkan sejumlah *statement* atau baris kode yang melakukan suatu pekerjaan spesifik. Misal kita ingin membuat sebuah fungsi yang dapat mencetak emoji buah-buahan:

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}
```

Apabila kode di atas dijalankan, kita tidak akan mendapatkan *output* apa-apa. Untuk mengeksekusi kode di dalam fungsi `printFruitEmojis`, kita harus memanggilnya dengan: `printFruitEmojis()`.

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}

// Memanggil fungsi.
printFruitEmojis();
```

Apabila kode di atas dijalankan, kita akan mendapatkan emoji buah-buahan tercetak di terminal:

```shell
🍏🍌🍉
```

Kita juga bisa berkali-kali memanggil fungsi `printFruitEmojis`:

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}

printFruitEmojis();
printFruitEmojis();
printFruitEmojis();
```

*Output* pada terminal:

```shell
🍏🍌🍉
🍏🍌🍉
🍏🍌🍉
```

## Memanggil Fungsi

Dalam PHP, kita bisa memanggil sebuah fungsi bahkan bila ia baru dideklarasikan setelahnya:

```php
printFruitEmojis();

function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}
```

Apabila kode di atas dijalankan, kita tetap akan mendapatkan emoji buah-buahan sebagaimana mestinya:

```shell
🍏🍌🍉
```

Meski begitu, fungsi yang dideklarasikan di dalam blok `if`, baru bisa dipanggil apabila kode di dalam blok `if` tersebut dieksekusi (kondisi bernilai `true`).

```php
$loveFruits = true;

// Memanggil printFruitEmojis di sini akan menghasilkan error:
// Uncaught Error: Call to undefined function printFruitEmojis()
// printFruitEmojis();

if ($loveFruits) {
    function printFruitEmojis()
    {
        echo "🍏🍌🍉\n";
    }
}

// Bisa dipanggil setelah blok if dan jika $loveFruits = true.
printFruitEmojis();
```

Begitupun deklarasi fungsi yang berada di dalam fungsi lainnya. Fungsi yang berada di dalam, baru bisa dipanggil apabila fungsi luarnya telah dipanggil.

```php
// Memanggil printFruitEmojis di sini akan menghasilkan error:
// Uncaught Error: Call to undefined function printFruitEmojis()
// printFruitEmojis();

getHealthyFoods();

// Bisa dipanggil setelah memanggil fungsi getHealthyFoods terlebih dahulu.
printFruitEmojis();

function getHealthyFoods()
{
    echo "👍🏻👍🏻👍🏻\n";

    function printFruitEmojis()
    {
        echo "🍏🍌🍉\n";
    }
}
```

## Aturan Penulisan Fungsi

Nama sebuah fungsi bisa terdiri dari huruf, angka, ataupun *underscore* (`_`). Pun begitu, nama fungsi tidak boleh didahului oleh angka. Berikut contoh nama-nama fungsi yang valid dalam PHP:

```php
function printFruitEmojis()
{
    //
}

function Print17FoodEmojis()
{
    //
}

function print_13_food_emojis()
{
    //
}

function _PRINT_some_EMOJIS()
{
    //
}
```

### Nama Fungsi Bersifat Case-Insensitive

Tidak seperti *variable*, nama fungsi bersifat *case-insensitive*. Sehingga fungsi `printFruitEmojis` dapat juga dipanggil dengan cara `printfruitemojis()` ataupun `PRINTFRUITEMOJIS()`.

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}

// These are all the same.
printFruitEmojis();
printfruitemojis();
PRINTFRUITEMOJIS();
PrintFRUITemojis();
```

> 🎨 **Konsistensi itu penting**
>
> Meski penulisan nama fungsi bersifat *case-insensitive*, namun ingat bahwa konsistensi penulisan kode itu penting. Saat memanggil sebuah fungsi, pastikan penulisan besar-kecilnya huruf sesuai dengan saat ia dideklarasikan.

### Panduan Penulisan Deklarasi Fungsi

Penulisan kurung kurawal pada fungsi pun tidak harus berada di baris yang baru. Semua contoh deklarasi fungsi di bawah ini valid dalam PHP:

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}

function printCatEmojis() {
    echo "😸😹😻\n";
}

function printFoodEmojis() { echo "🍔🍕🍡\n"; }

function printVegetableEmojis () {
    echo "🥦🍆🌶\n";
}
```

Berdasarkan panduan [PSR-1](https://www.php-fig.org/psr/psr-1/) dan [PER Coding Style](https://www.php-fig.org/per/coding-style/#44-methods-and-functions), aturan penulisan fungsi dan metode dapat dirumuskan ke dalam poin-poin berikut:

* Nama metode dituliskan dengan gaya *camel case* (`camelCase`). Untuk nama fungsi biasa tidak ada aturan khusus, tutorial ini menggunakan gaya yang sama.
* Tidak boleh ada spasi antara nama fungsi dengan tanda kurung `()`.
* Kurung kurawal pembuka harus berada di baris baru setelah nama fungsi.
* Kurung kurawal penutup harus berada di baris baru setelah `body` dari fungsi.

Contoh penulisan fungsi yang mengikuti panduan di atas:

```php
function printCatEmojis()
{
    echo "😸😹😻\n";
}

function printFoodEmojis()
{
    echo "🍔🍕🍡\n";
}

function printVegetableEmojis()
{
    echo "🥦🍆🌶\n";
}
```

### Tidak Boleh Menggunakan Nama Fungsi yang Sama

PHP tidak mendukung *function overloading*. Kita tidak bisa mendeklarasikan ulang fungsi yang sudah ada. Karenanya kita tidak bisa mendeklarasikan dua fungsi dengan nama yang sama—meski besar-kecil hurufnya berbeda (ingat nama fungsi bersifat *case-insensitive*):

```php
function printFruitEmojis()
{
    echo "🍏🍌🍉\n";
}

function PrintFruitEMOJIS()
{
    echo "🍋🍇🍈\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan *error* seperti di bawah ini:

```shell
Fatal error: Cannot redeclare function PrintFruitEMOJIS() (previously declared in ...)
```

### Gunakan Nama Fungsi yang Deskriptif

Sama seperti *variable*, usahakan untuk selalu memilih nama fungsi yang singkat namun deskriptif. Nama fungsi yang sedikit panjang namun deskriptif, akan jauh lebih baik daripada nama yang singkat namun sulit dipahami fungsinya. Usahakan juga untuk menggunakan kata kerja, seperti: `printSomething`, `calculateSomething`, `getSomething`, dan sebagainya. Perhatikan contoh pemanggilan fungsi-fungsi berikut:

```php
// Send monthly sales report to email.
send($email);

// Get the report in excel format from $start to $end.
getReport($start, $end);

// Apply discount to total.
discount($total, 0.1);

// Calculate total amount from the given array items.
getTotal($items);
```

Nama-nama fungsi yang dipanggil di atas bisa diubah menjadi lebih deskriptif. Sehingga dari namanya saja kegunaan dari fungsi tersebut mudah untuk dipahami. Dengan pilihan nama yang deskriptif, kita juga tidak memerlukan komentar penjelas seperti pada kode di atas.

```php
sendMonthlySalesReportViaEmail($recipient);

getExcelReportForDateRange($startDate, $endDate);

applyDiscount($total, 0.1);

calculateTotalFromItems($items);
```

## Konsep Code Reuse

Tujuan utama dari pengelompokan sejumlah baris kode ke dalam sebuah fungsi adalah untuk *code reuse*—penggunaan kembali kode yang sama. Melelahkan bukan jika kita harus menyalin ulang kode yang sama berkali-kali?

Sebagai contoh, kita akan menggunakan kode pada [latihan perulangan `for`](/posts/perulangan-php/#latihan-perulangan-for) untuk mencetak dua buah segitiga:

```php
// Print a triangle.
for ($row = 1; $row <= 10; $row++) {
    $chars = '';

    for ($col = 0; $col < $row; $col++) {
        $chars .= '*';
    }

    echo "$chars\n";
}

echo "\nTWO TRIANGLES\n\n";

// Print a triangle.
for ($row = 1; $row <= 10; $row++) {
    $chars = '';

    for ($col = 0; $col < $row; $col++) {
        $chars .= '*';
    }

    echo "$chars\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan dua segitiga pada terminal:

```shell
*
**
***
****
*****
******
*******
********
*********
**********

TWO TRIANGLES

*
**
***
****
*****
******
*******
********
*********
**********
```

Bisa kita lihat bahwa kode yang digunakan untuk mencetak segitiga yang pertama dan yang kedua sama persis. Seandainya *client* ingin mengganti karakter bintang (`*`) dengan emoji buah semangka (`🍉`). Kita harus mengganti karakter bintang di dua tempat yang berbeda.

```php
// Print a triangle.
for ($row = 1; $row <= 10; $row++) {
    $chars = '';

    for ($col = 0; $col < $row; $col++) {
        $chars .= '🍉';
    }

    echo "$chars\n";
}

echo "\nTWO TRIANGLES\n\n";

// Print a triangle.
for ($row = 1; $row <= 10; $row++) {
    $chars = '';

    for ($col = 0; $col < $row; $col++) {
        $chars .= '🍉';
    }

    echo "$chars\n";
}
```

Karena hanya ada di dua tempat, penggantian karakter bintang ke emoji semangka terbilang mudah. Namun bayangkan jika kode untuk mencetak segitiga ini ada di puluhan atau ratusan tempat yang berbeda! Saatnya menggunakan fungsi!

```php
function printTriangle()
{
    for ($row = 1; $row <= 10; $row++) {
        $chars = '';

        for ($col = 0; $col < $row; $col++) {
            $chars .= '🍉';
        }

        echo "$chars\n";
    }
}

printTriangle();
echo "\nTWO TRIANGLES\n\n";
printTriangle();
```

Dengan mengelompokkannya ke dalam fungsi `printTriangle`, kode yang kita tulis pun jauh lebih ringkas. Kita pun dapat dengan mudah mengakomodir perubahan pada kode pencetak segitiga. Pemilihan nama fungsi yang deskriptif juga membuat kode yang kita tuliskan menjadi lebih mudah untuk dipahami.

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti di bawah ini:

```shell
🍉
🍉🍉
🍉🍉🍉
🍉🍉🍉🍉
🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉🍉🍉

TWO TRIANGLES

🍉
🍉🍉
🍉🍉🍉
🍉🍉🍉🍉
🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉🍉
🍉🍉🍉🍉🍉🍉🍉🍉🍉🍉
```

Kita bisa *refactor* fungsi `printTriangle` dengan mengeluarkan *variable* `$chars` dari dalam perulangan `for`. Dengan begitu perintah `echo` cukup dieksekusi satu kali di akhir fungsi.

```php
function printTriangle()
{
    $chars = '';

    for ($row = 1; $row <= 10; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= '🍉';
        }

        $chars .= "\n";
    }

    echo $chars;
}
```

## Fungsi dengan Parameter

Kita dapat memberikan informasi kepada sebuah fungsi. Informasi atau data yang diberikan ini biasa disebut dengan istilah "argumen". Sebagai contoh, kita akan menggunakan fungsi `printTriangle`. Misal kita ingin agar fungsi `printTriangle` dapat menerima parameter `$size` yang menentukan panjang dan lebar dari segitiga yang dicetak.

```php
function printTriangle($size)
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= '🍉';
        }

        $chars .= "\n";
    }

    echo $chars;
}
```

Sekarang, untuk memanggil fungsi `printTriangle`, kita harus memberikan argumen untuk parameter `$size` juga:

```php
printTriangle(5);

echo "\nTWO TRIANGLES\n\n";

printTriangle(3);
```

Apabila dijalankan, kita akan mendapatkan segitiga berukuran `5x5` dan `3x3`:

```shell
🍉
🍉🍉
🍉🍉🍉
🍉🍉🍉🍉
🍉🍉🍉🍉🍉

TWO TRIANGLES

🍉
🍉🍉
🍉🍉🍉
```

> 💡 **Parameter vs Argumen**
>
> Parameter adalah nama *variable* yang digunakan dalam deklarasi fungsi: `$size`. Sedangkan argumen adalah data yang kita berikan pada fungsi, dalam kasus kita di atas: nilai `5` dan `3`. Pun begitu, umumnya istilah argumen dan parameter ini dapat saling ditukarkan.

### Fungsi dengan Beberapa Parameter

Fungsi juga dapat menerima argumen lebih dari satu. Setiap argumen yang diberikan harus dipisahkan oleh koma (`,`). Misal fungsi `printTriangle` kini menerima parameter kedua bernama `$character` untuk menentukan karakter apa yang digunakan untuk mencetak segitiga.

```php
function printTriangle($size, $character)
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    echo $chars;
}

printTriangle(5, '🍕');
echo "\nTWO TRIANGLES\n\n";
printTriangle(3, '🥝');
```

Perhatikan bahwa urutan argumen yang diberikan harus sama dengan urutan parameter pada deklarasi fungsinya (parameter `$size` dulu, baru `$character`). Apabila kode di atas dijalankan, kita akan mendapatkan *output* seperti di bawah:

```shell
🍕
🍕🍕
🍕🍕🍕
🍕🍕🍕🍕
🍕🍕🍕🍕🍕

TWO TRIANGLES

🥝
🥝🥝
🥝🥝🥝
```

## Fungsi Variadic

Fungsi *variadic* adalah fungsi yang jumlah argumennya tidak tentu. Bisa satu, dua, tiga, seratus, atau berapa saja. Parameter dari fungsi *variadic* dideklarasikan dengan menambahkan Operator `...`.

```php
function printSum(...$numbers)
{
    $total = 0;

    foreach ($numbers as $number) {
        $total += $number;
    }

    echo "$total\n";
}

printSum(100); // 100
printSum(1, 2, 3); // 6
printSum(5, 10, 25, 10, -5); // 45
```

Pada contoh di atas, kita dapat memanggil fungsi `printSum` dengan 1, 3, dan 5 argumen sekaligus. Semua argumen yang diberikan dapat diakses di dalam fungsi `printSum` sebagai parameter `$numbers`—perhatikan bagaimana kita menggunakan tiga titik (`...`) pada deklarasi parameter `$numbers`. Parameter `$numbers` adalah sebuah [*array*](/posts/tipe-data-php/#array) yang berisi deretan argumen yang diberikan. *Keyword* [`foreach`](/posts/perulangan-php/#perulangan-dengan-foreach) digunakan untuk mengakses setiap elemen dari *array* tersebut.

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran berupa hasil penjumlahan untuk setiap argumen yang diberikan:

```shell
100
6
45
```

Untuk membuktikan bahwa parameter pada fungsi *variadic* berupa *array*, coba jalankan kode berikut:

```php
function printNumbers(...$numbers)
{
    print_r($numbers);
}

printNumbers(5, 10, 25, 10, -5);
```

Kita akan mendapatkan keluaran seperti di bawah:

```shell
Array
(
    [0] => 5
    [1] => 10
    [2] => 25
    [3] => 10
    [4] => -5
)
```

Operator `...` juga bisa digunakan sebaliknya: memecah sebuah *array* menjadi argumen-argumen saat memanggil fungsi.

```php
$scores = [5, 10, 25];

echo max(...$scores); // Sama dengan max(5, 10, 25), hasilnya 25
```

### Parameter Fungsi Variadic dengan Parameter Lainnya

Kita bisa juga menggabungkan parameter biasa dengan parameter untuk fungsi *variadic*. Pastikan saja bahwa parameter untuk fungsi *variadic* dideklarasikan paling akhir:

```php
function printSum($message, ...$numbers)
{
    $total = 0;

    foreach ($numbers as $number) {
        $total += $number;
    }

    echo "$message: $total\n";
}

printSum('❤️ Total', 100);
printSum('💛 Total', 1, 2, 3);
printSum('💚 Total', 5, 10, 25, 10, -5);
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
❤️ Total: 100
💛 Total: 6
💚 Total: 45
```

### Fungsi Variadic untuk Versi PHP Lama

Pada kode yang sangat tua, kita mungkin masih menemukan fungsi [`func_get_args()`](https://www.php.net/manual/en/function.func-get-args.php). Fungsi ini mengembalikan semua argumen yang diberikan sebagai `array`:

```php
function printSum()
{
    $numbers = func_get_args();
    $total = 0;

    foreach ($numbers as $number) {
        $total += $number;
    }

    echo "$total\n";
}

printSum(1, 2, 3); // 6
```

Ada juga [`func_num_args()`](https://www.php.net/manual/en/function.func-num-args.php) untuk mengetahui jumlah argumen, dan [`func_get_arg()`](https://www.php.net/manual/en/function.func-get-arg.php) untuk mengambil satu argumen berdasarkan posisinya.

Ketiga fungsi ini masih bisa digunakan di PHP 8.5. Namun untuk kode baru gunakanlah operator `...`, karena dari deklarasinya saja kita langsung tahu bahwa fungsi tersebut menerima banyak argumen.

## Nilai Default Argumen pada Fungsi

Sebuah fungsi bisa juga memiliki nilai *default* untuk argumennya. Misal parameter `$character` pada fungsi `printTriangle` memiliki nilai *default* berupa emoji semangka (`🍉`).

```php
function printTriangle($size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    echo $chars;
}
```

Sekarang kita bisa memanggil fungsi `printTriangle` tanpa memberikan argumen kedua untuk parameter `$character`.

```php
// Tanpa memberikan argumen kedua.
printTriangle(5);

echo "\nTWO TRIANGLES\n\n";

// Tetap bisa mengatur karakter yang dicetak.
printTriangle(3, '🥝');
```

Apabila dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
🍉
🍉🍉
🍉🍉🍉
🍉🍉🍉🍉
🍉🍉🍉🍉🍉

TWO TRIANGLES

🥝
🥝🥝
🥝🥝🥝
```

### Nilai Default Harus berupa Ekspresi Konstan

Nilai *default* yang diberikan kepada parameter umumnya bertipe `boolean`, `integer`, `float`, `string`, `array`, atau `null`. Berikut adalah contoh-contoh nilai *default* yang valid:

```php
// Default value berupa boolean.
function removeTemporaryDirectory($force = false)
{
    //
}

// Default value berupa integer.
function boilTheWater($maxTemperature = 100)
{
    //
}

// Default value berupa float.
function applyWelcomeDiscount($discount = 0.05)
{
    //
}

// Default value berupa string.
function sayHello($message = 'Hello there!')
{
    //
}

// Default value berupa array.
function getRandomCharacter($characters = ['Yoda', 'Spock', "Teal'c"])
{
    //
}

// Default value berupa null.
function getConfiguration($default = null)
{
    //
}
```

Sejak PHP 8.1, nilai *default* juga bisa berupa objek baru:

```php
function printYear($date = new DateTime())
{
    echo $date->format('Y');
}

printYear(); // Mencetak tahun sekarang.
printYear(new DateTime('2075-12-01')); // 2075
```

Selain itu, nilai *default* terbatas pada ekspresi yang bersifat konstan. Kita bisa menggunakan operator, tapi tidak bisa melibatkan *variable* lain atau memanggil fungsi:

```php
// ✅ Valid karena ekspresi bersifat konstan.
function setTimeLimit($seconds = 60 * 5)
{
    //
}
```

```php
// ❌ Fatal error: Constant expression contains invalid operations
function getRandomNumber($max = rand())
{
    //
}
```

### Parameter dengan Nilai Default Harus Ditempatkan di Akhir

Perlu diperhatikan bahwa parameter yang memiliki nilai *default*, harus selalu ditempatkan di akhir.

```php
// ✅ Valid.
function printTriangle($size, $character = '🍉')
{
    //
}

// ✅ Valid karena $size memiliki nilai default juga.
function printReversedTriangle($character = '🍉', $size = 5)
{
    //
}

// ❌ Nilai default dari $character tidak akan pernah terpakai.
function printBigTriangle($character = '🍉', $size)
{
    //
}
```

Untuk fungsi yang terakhir, `$character` tetap wajib diisi. Sejak PHP 8.0 kita juga akan mendapatkan pesan seperti berikut:

```text
Deprecated: printBigTriangle(): Optional parameter $character declared before required parameter $size is implicitly treated as a required parameter
```

## Named Argument

Sejak PHP 8.0, kita bisa menyebutkan nama parameter saat memanggil sebuah fungsi. Fitur ini dinamakan *named argument*:

```php
function printLine($size, $character = '🍉', $prefix = '')
{
    echo $prefix . str_repeat($character, $size) . "\n";
}

// Urutan argumen boleh berbeda dengan urutan parameternya.
printLine(character: '🥝', size: 3); // 🥝🥝🥝

// Lewati $character, langsung isi $prefix.
printLine(3, prefix: '👉 '); // 👉 🍉🍉🍉
```

Dengan *named argument*, kita bisa melewati parameter yang memiliki nilai *default*. Kode pun lebih mudah dibaca, terutama saat memanggil fungsi yang parameternya banyak. Ini juga berlaku untuk fungsi bawaan PHP:

```php
echo number_format(num: 1234567.891, decimals: 2); // 1,234,567.89
```

> ⚠️ Jika kita menggabungkan argumen biasa dengan *named argument*, argumen biasa harus ditempatkan lebih dulu. Ingat juga bahwa mengganti nama parameter akan merusak kode lain yang memanggil fungsi tersebut dengan *named argument*.

## Passing by Value vs Passing by Reference

Secara *default* argumen yang diberikan pada sebuah fungsi merupakan data salinan saja. Sehingga perubahan nilai argumen di dalam fungsi tidak akan memengaruhi nilai orisinal dari argumen yang diberikan. Dalam pemrograman proses ini disebut: *passing by value*. Perhatikan contoh berikut:

```php
function printLoveMessage($message)
{
    $message .= " ❤️💛💚\n";
    echo $message;
}

$myMessage = 'Hello World';
printLoveMessage($myMessage); // Hello World ❤️💛💚
echo $myMessage; // Hello World
```

Di dalam fungsi `printLoveMessage` kita mengubah nilai dari parameter `$message` yang diberikan dengan menambahkan tiga karakter emoji. Pun begitu, nilai dari *variable* `$myMessage` yang dijadikan argumen tetaplah sama meski fungsi `printLoveMessage` telah dipanggil. Hal ini terjadi karena salinan dari *variable* `$myMessage` lah yang diberikan pada fungsi `printLoveMessage`.

Cara lain untuk memberikan argumen kepada sebuah fungsi adalah dengan *passing by reference*. Bukan salinan yang diberikan, namun referensi datanya langsung. Ini membuat perubahan argumen di dalam fungsi akan turut mengubah sumber aslinya. Agar yang diberikan kepada fungsi adalah referensi dari argumennya, gunakan simbol `&` di depan nama parameter.

```php
function printLoveMessage(&$message)
{
    $message .= " ❤️💛💚\n";
    echo $message;
}

$myMessage = 'Hello World';
printLoveMessage($myMessage); // Hello World ❤️💛💚
echo $myMessage; // Hello World ❤️💛💚
```

Apabila kode di atas dijalankan, kita bisa melihat bahwa nilai dari *variable* `$myMessage` ikut berubah. Ini terjadi karena yang diberikan pada fungsi `printLoveMessage` merupakan referensi data dari argumen `$myMessage`. Sehingga perubahan pada parameter `$message` di dalam blok fungsi akan turut mengubah nilai dari `$myMessage`.

> ⚠️ **Sebisa mungkin hindari pass by reference**
>
> Meski dimungkinkan, sebisa mungkin hindari memberikan argumen dengan cara *pass by reference*. Dengan *pass by reference* fungsi kita memiliki potensi untuk memodifikasi *variable* di luar cakupannya. Kasusnya sama persis seperti saat menggunakan global *variable*. Kita harus ekstra hati-hati. Salah saja memodifikasi argumen yang diberikan dengan cara *pass by reference*, efeknya bisa beruntun di tempat-tempat lain di mana nilai argumen tersebut diandalkan.

### Argumen berupa Objek Diberikan dengan cara Passing By Reference?

Salah satu pemahaman keliru yang kerap muncul dalam tutorial-tutorial PHP adalah: "Secara *default* argumen berupa objek diberikan dengan cara *passing by reference*". Pernyataan ini tidak sepenuhnya benar.

Ketika sebuah objek di-*assign* ke dalam sebuah *variable*. *Variable* tersebut hanya akan menyimpan *object identifier*-nya saja dan bukan nilai objek yang sebenarnya. *Object identifier* ini dapat digunakan untuk mengakses objek yang sebenarnya. Saat *variable* objek ini dijadikan argumen, nilai dari *variable* ini akan disalin (*pass by value*) sebelum diberikan kepada fungsi. Jadi bukan referensi datanya yang diberikan, namun tetap salinan dari nilai *variable* tersebut.

Karena salinan yang diberikan pada fungsi menyimpan nilai *object identifier* yang sama, maka salinan ini juga akan merujuk pada objek yang sama pula. Karenanya memberikan objek sebagai argumen akan tampak seperti "*pass by reference*"—mengubah objek dalam fungsi akan turut mengubah nilai orisinalnya di luar fungsi. Perhatikan kode berikut:

```php
function backToTheFuture($date)
{
    $date->setDate(2045, 10, 21);
}

$myDate = new DateTime('2075-12-01');

echo $myDate->format('d F Y') . "\n"; // 01 December 2075

backToTheFuture($myDate);

echo $myDate->format('d F Y'); // 21 October 2045
```

Perhatikan bagaimana nilai dari *variable* `$myDate` berubah dari `01 December 2075` menjadi `21 October 2045` setelah dijadikan argumen untuk fungsi `backToTheFuture`—padahal kita tidak menggunakan simbol `&` untuk *pass by reference*. Ini karena *variable* `$myDate` sebetulnya hanya menampung *object identifier* dari *instance* `DateTime`. Sehingga salinannya yang diberikan pada fungsi `backToTheFuture` juga akan merujuk pada *instance* `DateTime` yang sama.

## Rangkuman Parameter dan Argumen

Dari bagian ini, dapat kita simpulkan beberapa hal:

* Fungsi digunakan untuk mengelompokkan sejumlah *statement* yang melakukan suatu pekerjaan spesifik.
* Nama fungsi bisa terdiri dari huruf, angka dan *underscore*. Pun begitu nama fungsi tidak boleh didahului oleh angka.
* Nama fungsi bersifat *case-insensitive*. Pun begitu, saat memanggil fungsi usahakan agar penulisan besar-kecilnya huruf sesuai dengan deklarasi.
* Tidak boleh ada dua deklarasi fungsi dengan nama yang sama.
* Usahakan untuk selalu menggunakan nama fungsi yang singkat namun deskriptif.
* Tujuan utama dari penggunaan fungsi adalah untuk *code reuse*. Membuat kode yang kita buat lebih ringkas, mudah untuk dimodifikasi, dan modular.
* Fungsi bisa menerima argumen dari pemanggilnya.
* Fungsi *variadic* adalah fungsi yang menerima argumen dengan jumlah yang tak tentu.
* Dalam deklarasi fungsi, kita bisa menentukan nilai *default* dari sebuah parameter. Nilainya harus berupa ekspresi yang konstan atau objek baru.
* Dengan *named argument*, kita bisa menyebutkan nama parameter saat memanggil fungsi.
* Secara *default* argumen untuk fungsi diberikan dengan cara *pass by value*—yang diberikan pada fungsi merupakan data salinan.
* *Variable* yang di-*assign* sebuah objek, hanya akan menyimpan *object identifier*-nya saja. Sehingga apabila diberikan sebagai argumen kepada sebuah fungsi, salinannya juga akan merujuk pada objek yang sama.
