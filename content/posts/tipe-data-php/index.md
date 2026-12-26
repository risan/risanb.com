---
languageCode: id
title: "Tipe Data dalam PHP"
date: 2018-04-27T10:03:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Kenali tipe data dalam PHP: boolean, integer, float, string, array, objek, hingga null. Juga cara kerja type juggling dan type casting."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian ini kita akan mengenal ragam tipe data dalam PHP, juga bagaimana PHP mengubah suatu tipe data ke dalam tipe data lainnya.

*Ini adalah bagian 3 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

Setiap nilai dalam PHP memiliki tipe data. Secara garis besar, tipe data dalam PHP bisa dibagi ke dalam 3 kategori:

1. Empat tipe data Skalar:
    * [Boolean](#boolean)
    * [Integer](#integer)
    * [Float](#float)
    * [String](#string)
2. Empat tipe data *Compound* atau gabungan:
    * [Array](#array)
    * [Object](#object)
    * [Callable](#callable)
    * [Iterable](#iterable)
3. Dua tipe data spesial:
    * [Resource](#resource)
    * [NULL](#null)

Selain itu ada juga beberapa [tipe data *pseudo*](#tipe-data-pseudo) yang kerap kita temui dalam dokumentasi PHP.

![Is mayonnaise a data type?](is-mayonnaise-a-data-type.jpg)

## Tipe Data Skalar

Tipe data skalar adalah tipe data yang hanya mengandung satu nilai. Ada empat tipe data skalar dalam PHP:

### Boolean

Boolean merupakan tipe data yang paling sederhana. Ia berguna untuk mengekspresikan sebuah nilai kebenaran: `true` atau `false`.

```php
$isAwesome = true;

if ($isAwesome) {
    echo 'You are awesome! 😎'; // Tercetak bila isAwesome = true
} else {
    echo 'Sorry, you are not awesome. 😔'; // Tercetak bila isAwesome = false
}
```

### Integer

*Integer* merupakan tipe data untuk bilangan bulat. Rentang *integer* sangat bergantung pada *platform*-nya. Untuk sistem 32-bit rentang angkanya mulai dari `-2,147,483,648` hingga `2,147,483,647`. Sementara untuk sistem 64-bit, rentang angkanya mencapai ± 9,2 juta triliun.

```php
$price = 125000;
$daysWithoutInstantNoodles = 0;
$accountBalance = -30;
```

Kita bisa juga menuliskan data *integer* dengan notasi basis bilangan lainnya:

* Oktal (basis 8): dahului bilangan dengan `0o` atau `0`.
* Heksadesimal (basis 16): dahului bilangan dengan `0x`.
* Biner (basis 2): dahului bilangan dengan `0b`.

```php
echo 0o100; // Oktal => 64
echo 0100; // Oktal, cara penulisan lama => 64
echo 0xFF; // Heksadesimal => 255
echo 0b101; // Biner => 5
```

Agar bilangan yang panjang lebih mudah dibaca, kita bisa memisahkan angkanya dengan *underscore* (`_`). Tanda ini tidak memengaruhi nilainya:

```php
echo 1_000_000; // 1000000
```

### Float

*Float* atau dikenal juga sebagai *double* merupakan tipe data untuk bilangan pecahan desimal.

```php
$pi = 3.14;
$temperatureInCelsius = -30.5;
```

Kita juga bisa mengekspresikan tipe data *float* dalam bentuk eksponensial:

```php
echo 1.5e3; // 1.5 * 10^3 = 1500
echo 1.5e-3; // 1.5 * 10^-3 = 0.0015
```

> ⚠️ **Jangan gunakan float untuk mengecek kesetaraan nilai**
>
> Untuk tipe data *float*, PHP sendiri menerapkan standar [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) di mana *error* maksimum karena proses pembulatannya sebesar `1.11e-16`.
>
> Selain itu karena keterbatasan komputer, angka pecahan seperti `0.1` atau `0.7`; tidak bisa direpresentasikan dengan baik. Oleh karenanya hindari penggunaan *float* untuk mengecek kesetaraan nilai.

Perhatikan contoh kode di bawah, persamaan yang seharusnya menghasilkan nilai `true`, justru menghasilkan `false`.

```php
var_dump(1 - 0.7 === 0.3); // false

var_dump(0.1 + 0.7 === 0.8); // false
```

Untuk membandingkan dua nilai *float*, hitung selisihnya lalu cek apakah selisih tersebut cukup kecil. PHP menyediakan konstanta `PHP_FLOAT_EPSILON` untuk ini:

```php
var_dump(abs((1 - 0.7) - 0.3) < PHP_FLOAT_EPSILON); // true
```

### String

*String* merupakan tipe data untuk serangkaian karakter—bisa berupa huruf, angka, juga simbol. Ada empat cara untuk menuliskan data *string* dalam PHP:

1. Dengan kutip tunggal
2. Dengan kutip ganda
3. Dengan *syntax Heredoc*
4. Dengan *syntax Nowdoc*

**1. Dengan kutip tunggal:**

```php
echo 'Hello there!';

// Tidak bisa mencetak variable.
$general = 'Kenobi';
echo 'Hello $general'; // Hello $general

// Mencetak variable dengan concatenation.
echo 'Hello '. $general . '!'; // Hello Kenobi!

// Mencetak tanda kutip tunggal.
echo 'You can\'t win Anakin!'; // You can't win Anakin!

// Mencetak tanda kutip ganda.
// Yoda said "Do or do not, there is no try"
echo 'Yoda said "Do or do not, there is no try"';

// Tidak bisa mencetak escaped-characters.
// Tercetak tanpa baris baru: Never gonna give you up\nNever gonna let you down
echo 'Never gonna give you up\nNever gonna let you down';
```

**2. Dengan kutip ganda**

Cara kedua adalah dengan menggunakan kutip ganda. Dengan kutip ganda, kita bisa mencetak *variable* maupun [*escaped-characters*](https://www.php.net/manual/en/language.types.string.php#language.types.string.syntax.double).

```php
echo "Hello there!";

// Bisa mencetak variable.
$general = 'Kenobi';
echo "Hello $general"; // Hello Kenobi

// Memisahkan variable dengan string lainnya.
echo "{$general}'s lightsaber is blue."; // Kenobi's lightsaber is blue

// Mencetak tanda kutip tunggal.
echo "You can't win Anakin!"; // You can't win Anakin!

// Mencetak tanda kutip ganda.
// Yoda said "Do or do not, there is no try"
echo "Yoda said \"Do or do not, there is no try\"";

// Bisa mencetak escaped-characters. \n akan mencetak baris baru.
echo "Never gonna give you up\nNever gonna let you down";
```

![Never gonna give you up. Never gonna let you down.](rick-astley.gif)

**3. Dengan syntax Heredoc**

Cara ketiga adalah dengan *syntax heredoc*—menggunakan tanda `<<<`. Ia bekerja seperti tanda kutip ganda, sehingga kita bisa mencetak *variable* ataupun *escaped-characters*.

```php
$general = 'Kenobi';

echo <<<EOD
Hi There!
Hello $general!
\t— Star Wars Episode 3
EOD;
```

Label yang digunakan tidak harus selalu `EOD`, kita bisa menggunakan label apa saja selama diakhiri dengan label yang sama. Aturan penamaannya sama seperti *variable*.

```php
echo <<<_Conversation_1
Hi There!
_Conversation_1;
```

Perhatikan juga bahwa tidak boleh ada karakter lain pada baris yang sama setelah label pembuka:

```php
// Isi string harus berada di baris baru.
echo <<<EOD Hi There!
Hello Kenobi!
EOD;
```

Label penutup boleh menjorok ke dalam. Indentasi pada label penutup ini akan dihapus dari setiap baris isinya, sehingga *heredoc* tetap rapi saat berada di dalam blok kode:

```php
// Tercetak tanpa 4 spasi di awal baris.
echo <<<EOD
    Hi There!
    Hello Kenobi!
    EOD;
```

Namun isi *heredoc* tidak boleh kurang menjorok dibandingkan label penutupnya:

```php
// Parse error: Invalid body indentation level
// (expecting an indentation level of at least 4)
echo <<<EOD
Hi There!
    EOD;
```

**4. Dengan syntax Nowdoc**

Cara keempat adalah dengan *syntax nowdoc*. Sama-sama menggunakan tanda `<<<`, namun label pembukanya diapit oleh kutip tunggal. Ia bekerja seperti kutip tunggal untuk *heredoc*, sehingga kita tidak bisa mencetak *variable* ataupun *escaped-characters*.

```php
echo <<<'EOD'
Hi There!
Hello Kenobi!
EOD;
```

## Tipe Data Compound

Kategori tipe data yang kedua adalah *compound*. Dinamakan *compound* karena tipe data ini bisa terdiri dari satu atau lebih tipe data lainnya.

### Array

Tipe data *array* atau larik adalah tipe data yang bisa menampung deretan data lainnya. Setiap elemen data dalam *array* dipisahkan oleh koma (`,`). Ada dua cara untuk mendeklarasikan sebuah *array*:

1. Dengan *keyword* `array()`
2. Dengan *short array syntax* (`[]`)

**1. Dengan keyword `array()`**

Cara pertama adalah dengan menggunakan konstruksi bahasa `array()`:

```php
$siths = array('Darth Vader', 'Darth Maul', 'Kylo Ren');

// Mencetak array $siths.
print_r($siths);
```

> 👍🏻 **Mencetak array dengan fungsi `print_r`**
>
> `print_r` adalah fungsi yang dapat kita gunakan untuk mencetak sebuah ekspresi atau *variable* sehingga isi informasi dari *variable* tersebut mudah dibaca oleh manusia. `print_r` sangat berguna untuk mencetak struktur dari sebuah *array*.

**2. Dengan short array syntax**

Cara kedua adalah dengan *short array syntax*, di mana deretan data diapit di antara kurung siku: `[` dan `]`. *Syntax* ringkas ini tersedia sejak PHP versi 5.4.

```php
$siths = ['Darth Vader', 'Darth Maul', 'Kylo Ren'];

// Mencetak array $siths.
print_r($siths);
```

> 🎨 **Gunakan short array syntax**
>
> Hasil keduanya sama saja. Panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/) mengharuskan kita untuk menggunakan *short syntax*, dan *framework* seperti Symfony dan Laravel pun menggunakannya. Bentuk `array()` masih bisa ditemui pada kode lama dan WordPress.

Tidak hanya *string*, *array* juga bisa menampung beragam tipe data lainnya: *integer*, *boolean*, *string*, bahkan *array* lainnya.

```php
// Array dengan data-data boolean.
$states = [true, false, true];

// Array dengan data-data integer.
$oddNumbers = [1, 3, 5, 7];

// Array dengan data-data float.
$prices = [100.0, 42.5, 60.75];

// Tipe data dalam array tidak harus satu jenis.
$mixedItems = ['Random', 10, 12.5, true];

// Array berisi array lainnya.
$characters = [
    ['Darth Vader', 'Darth Maul', 'Kylo Ren'],
    ['Obi-Wan Kenobi', 'Luke Skywalker', 'Rey']
];
```

Kita akan pelajari *array* lebih lanjut di bagian lainnya.

### Object

*Object* atau objek ini merupakan hasil inisiasi dari sebuah kelas. Kita bisa menganggap kelas sebagai *blueprint* atau cetak birunya, sementara objek merupakan benda nyata dari *blueprint* tersebut. Dalam PHP kita menginisiasi sebuah kelas dengan *keyword* `new`:

```php
// Menginisiasi kelas DateTime dan menyimpan referensi objeknya di dalam
// variable $dateTime.
$dateTime = new DateTime();
```

Kita akan bahas lebih jauh tentang objek di tutorial lainnya.

### Callable

*Callable* (sebelumnya dikenal dengan *callback*) merupakan tipe data yang nilainya bisa dipanggil layaknya sebuah fungsi. Kita bisa menggunakan fungsi [`call_user_func()`](https://www.php.net/manual/en/function.call-user-func.php) untuk memanggil sebuah *callable*.

```php
// Untuk fungsi-fungsi bawaan PHP, callable dapat berupa string.
// Sama dengan memanggil fungsi: rand()
echo call_user_func('rand'); // Mencetak angka acak.

// Callable dapat berupa array di mana item 1 berupa objek dan item 2 berupa
// nama metode yang ingin dipanggil.
// Sama dengan memanggil: $dateTime->getTimestamp()
$dateTime = new DateTime();
echo call_user_func([$dateTime, 'getTimestamp']);
```

Sejak PHP 8.1, cara yang paling ringkas untuk membuat *callable* dari sebuah fungsi adalah dengan menuliskan `(...)` setelah namanya:

```php
$countLength = strlen(...);

echo $countLength('Yoda'); // 4
```

Masih banyak cara-cara lainnya untuk mendeklarasikan sebuah *callable*, cek [dokumentasi *callable*](https://www.php.net/manual/en/language.types.callable.php) untuk lebih lengkapnya.

### Iterable

*Iterable* merupakan sebutan untuk data yang bisa digunakan dalam perulangan [`foreach`](/posts/perulangan-php/#perulangan-dengan-foreach). *Array* dan semua objek yang mengimplementasikan [*interface* `Traversable`](https://www.php.net/manual/en/class.traversable.php) tergolong *iterable*. Dalam PHP, `iterable` merupakan alias dari `array|Traversable`.

## Tipe Data Spesial

### Resource

*Resource* merupakan tipe data yang spesial karena ia menyimpan referensi pada *resource* eksternal, contohnya *pointer* ke sebuah *file*.

```php
// Membuka file test.txt untuk dibaca. Pastikan file-nya tersedia.
$resource = fopen('test.txt', 'r');

// Mencetak baris pertama dari file.
echo fgets($resource);

// Menutup file pointer.
fclose($resource);
```

> 💡 Tipe data *resource* perlahan digantikan oleh objek. Sejak PHP 8.0 misalnya, sesi *cURL* tidak lagi berupa *resource* melainkan objek dari kelas `CurlHandle`.

### NULL

*NULL* berarti sebuah *variable* tidak memiliki nilai. Kita bisa menggunakan fungsi `is_null()` untuk mengecek jika sebuah *variable* memiliki nilai atau tidak.

```php
$emptiness = null;

var_dump(is_null($emptiness)); // bool(true)
```

## Tipe Data Pseudo

Dokumentasi PHP kerap menggunakan beberapa sebutan tipe data berikut. Dulu sebutan-sebutan ini hanya ada dalam dokumentasi, namun kini sebagian besarnya bisa kita gunakan pada [deklarasi tipe data fungsi](/posts/tipe-data-fungsi-php/#deklarasi-tipe-data-pada-parameter-fungsi):

* `mixed`: Data dapat memiliki tipe data apa saja (sejak PHP 8.0).
* `int|float`: Data dapat berupa `integer` atau `float`. Gabungan seperti ini disebut *union type* (sejak PHP 8.0).
* `array|object`: Data dapat berupa `array` atau `object`.
* `void`: Fungsi atau metode tidak mengembalikan apa-apa (sejak PHP 7.1).

## Type Juggling

Dalam PHP, kita tidak bisa secara eksplisit mengatur tipe data dari sebuah *variable* saat dideklarasikan. Tipe data dari sebuah *variable* bisa berubah-ubah tergantung dari bagaimana ia digunakan. Istilah ini dikenal sebagai *type juggling*:

```php
// Mulanya $num adalah string.
$num = '10';

// Sekarang $num adalah integer dengan nilai: 50
$num = $num * 5;

// Sekarang $num menjadi float dengan nilai: 25
$num = $num * 0.5;

```

Hal yang sama tidak berlaku untuk *string* yang bukan berupa angka. Jika *string* hanya diawali angka, PHP akan menggunakan angkanya dan menampilkan pesan *warning*. Jika tidak diawali angka sama sekali, kita akan mendapatkan `TypeError`:

```php
// Warning: A non-numeric value encountered
$num = '10 ewok' * 5; // 50

// Fatal error: Uncaught TypeError: Unsupported operand types: string * int
$num = 'ewok' * 5;
```

## Type Casting

*Type casting* digunakan untuk mengubah sebuah tipe data ke dalam tipe data lainnya.

```php
$str = '100.5'; // $str berupa string.
$num1 = (int) $str; // Mengubah string menjadi integer: 100
$num2 = (float) $str; // Mengubah string menjadi float: 100.5
$bool = (bool) $str; // Mengubah string menjadi boolean: true
$arr = (array) $str; // Mengubah string menjadi array: ["100.5"]
$obj = (object) $str; // Mengubah string menjadi objek: stdClass
```

> ⚠️ **Gunakan nama tipe yang pendek**
>
> Sejak PHP 8.5, penulisan `(integer)`, `(boolean)`, `(double)`, dan `(binary)` sudah *deprecated*. Gunakan `(int)`, `(bool)`, `(float)`, dan `(string)`.

Beberapa contoh hasil *type casting* yang kadang bisa membingungkan:

```php
var_dump((bool) 0); // Mengubah integer 0 ke dalam boolean: false
var_dump((bool) -12); // Mengubah integer negatif ke dalam boolean: true
var_dump((bool) -1.5); // Mengubah float negatif ke dalam boolean: true

var_dump((bool) ''); // Mengubah string kosong ke dalam boolean: false
var_dump((bool) ' '); // Mengubah string yang hanya mengandung spasi ke dalam boolean: true

var_dump((bool) []); // Mengubah array kosong ke dalam boolean: false

var_dump((float) []); // Mengubah array kosong ke dalam float: 0.0
var_dump((float) [1, 2]); // Mengubah array ke dalam float: 1.0
var_dump((float) ''); // Mengubah string kosong ke dalam float: 0.0
var_dump((float) ' '); // Mengubah string yang hanya mengandung spasi ke dalam float: 0.0
var_dump((float) 'hello12'); // Mengubah string yang didahului huruf ke dalam float: 0.0
var_dump((float) '12hello'); // Mengubah string yang didahului angka ke dalam float: 12.0
```

> 👍🏻 **Mencetak tipe data dan nilai dengan `var_dump`**
>
> `var_dump` merupakan fungsi bawaan PHP untuk mencetak nilai sekaligus tipe data dari satu atau beberapa ekspresi. Meski sederhana, `var_dump` kerap digunakan dalam proses *debugging*.

## Latihan Tipe Data

Untuk latihan, buatlah *file* PHP baru dengan nama `06_data_types.php`. Ketikkan kode di bawah yang menggunakan beberapa tipe data sekaligus:

```php
<?php

// Boolean.
$isCool = true;

if ($isCool) {
    echo "You are cool! 😎<br>";
} else {
    echo "You are not cool. 😔<br>";
}

// Integer.
$daysWithoutInstantNoodles = 120;
$accountBalance = -50000;

echo "Days without instant noodles: $daysWithoutInstantNoodles 🍜<br>";
echo "Account balance: $accountBalance 💸<br>";

// Float.
$pi = 3.14159;
$temperatureInCelsius = -29.5;

echo "PI: $pi 🥧<br>";
echo "Temperature in Iceland: {$temperatureInCelsius}° Celsius ⛄<br>";

echo 'Limitation in float: 1 - 0.7 == 0.3 >> ';
var_dump(1 - 0.7 == 0.3);
echo ' 🤔<br>';

// String.
$yodaQuote = 'Do or do not, there is no try';
echo "Yoda said \"$yodaQuote\" 🐨<br>";

// Array.
$siths = ['Darth Vader', 'Darth Maul', 'Kylo Ren',];
print_r($siths);
echo ' 👹<br>';

// NULL.
$emptiness = null;
echo 'Emptiness: ';
var_dump($emptiness);
echo ' 👻<br>';
```

Apabila kita jalankan kode di atas pada *browser*, kita akan mendapatkan hasil seperti berikut:

![Latihan tipe data](08-data-types-exercise.png)

Buat kembali *file* PHP baru dan beri nama `07_type_juggling_casting.php`. Cobalah kode berikut untuk mendemonstrasikan *type juggling* dan *type casting* yang kadang membingungkan dalam PHP:

```php
<?php

// Type juggling.
var_dump('10' * 5); // int(50)
var_dump('10.5' + 0.5); // float(11)
var_dump('10 ewok' * 5); // Warning: A non-numeric value encountered, int(50)
var_dump('-10.5 power' + 0.5); // Warning: A non-numeric value encountered, float(-10)

// Type casting.
var_dump((bool) 0); // bool(false)
var_dump((bool) -12); // bool(true)
var_dump((bool) -1.5); // bool(true)
var_dump((bool) ''); // bool(false)
var_dump((bool) '   '); // bool(true)
var_dump((bool) []); // bool(false)
var_dump((bool) [false]); // bool(true)

var_dump((float) ''); // float(0)
var_dump((float) ' '); // float(0)
var_dump((float) 'hello12'); // float(0)
var_dump((float) '-12.5hello'); // float(-12.5)
```

## Rangkuman Tipe Data

Dari pembahasan subbab tipe data ini, kita bisa simpulkan beberapa poin berikut:

* `Boolean` adalah tipe data sederhana yang hanya memiliki dua kemungkinan kondisi: `true` atau `false`.
* `Integer` adalah tipe data untuk bilangan bulat, baik negatif ataupun positif.
* `Float` adalah tipe data untuk bilangan pecahan desimal.
* Karena keterbatasan komputer untuk merepresentasikan bilangan pecahan, jangan mengecek kesetaraan nilai `float` dengan `===`.
* `String` adalah tipe data untuk serangkaian karakter: bisa berupa huruf, angka, atau simbol.
* Kita bisa menyisipkan *variable* ke dalam sebuah `string` yang dideklarasikan dengan kutip ganda ataupun *syntax heredoc*.
* `Array` adalah tipe data yang bisa menampung deretan data lainnya.
* `Null` merupakan tipe data spesial yang menunjukkan ketiadaan nilai pada sebuah *variable*.
* Dalam PHP kita tidak bisa secara eksplisit menentukan tipe data dari sebuah *variable*. Tipe data dari sebuah *variable* berubah-ubah tergantung dari bagaimana ia digunakan—proses ini disebut *type juggling*.
* Dengan *type casting* kita bisa mengubah suatu tipe data ke dalam tipe data yang lain.
