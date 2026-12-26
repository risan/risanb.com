---
languageCode: id
title: "Nilai Kembalian dan Tipe Data Fungsi PHP"
date: 2018-04-27T10:08:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar mengembalikan nilai dari fungsi PHP dan mendeklarasikan tipe datanya: nullable, union type, void, dan mode strict typing."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian sebelumnya kita sudah belajar membuat fungsi dan memberinya argumen. Sekarang kita akan belajar mengembalikan sebuah nilai dari fungsi, juga menentukan tipe data untuk parameter dan nilai kembaliannya.

*Ini adalah bagian 8 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Fungsi dengan Nilai Kembalian

*Keyword* `return` dapat kita gunakan di dalam fungsi untuk mengembalikan suatu nilai pada pemanggilnya. Perhatikan contoh berikut:

```php
function sum($number1, $number2)
{
    return $number1 + $number2;
}

// Simpan hasil kembalian di dalam variable.
$total = sum(10, 5);
echo $total; // 15

// Cetak hasil kembalian.
echo sum(5, 7); // 12
echo sum(20, -4); // 16

// Gunakan hasil kembalian dalam operasi lain.
echo sum(10, 5) + 2; // 17
```

Saat fungsi `sum()` dipanggil, ia akan mengembalikan hasil penjumlahan dari parameter `$number1` dan `$number2`. Kita dapat menyimpan hasil kembalian ini di dalam *variable*, mencetaknya langsung, atau bahkan menggunakannya di dalam operasi lain.

Perlu diingat juga bahwa sisa kode fungsi setelah *statement* `return` tidak akan pernah dieksekusi:

```php
function sum($number1, $number2)
{
    echo "I will be executed!\n";

    return $number1 + $number2;

    echo "I won't be executed!";
}

echo sum(5, 10);
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
I will be executed!
15
```

Kita kembali ke fungsi `printTriangle`, mari modifikasi fungsi tersebut agar mengembalikan nilai `$chars`:

```php
function createTriangleChars($size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

echo createTriangleChars(5);
echo "\nTWO TRIANGLES\n\n";
echo createTriangleChars(3, '🥝');
```

Kita ganti nama fungsi `printTriangle` menjadi `createTriangleChars`, karena fungsi ini tidak lagi bertanggung jawab untuk mencetak segitiga. Fungsi `createTriangleChars` hanya bertanggung jawab untuk membuat `string` yang berisi karakter-karakter pembentuk segitiga. Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti di bawah:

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

### Fungsi dengan Nilai Kembalian Null

Fungsi yang tidak menggunakan *keyword* `return`, akan memiliki nilai kembalian `null`. Dua fungsi di bawah ini akan sama-sama mengembalikan nilai `null`:

```php
// Tidak mengembalikan apa-apa.
function returnNothing()
{
    //
}

// Secara eksplisit mengembalikan null.
function explicitlyReturnNull()
{
    return null;
}

var_dump(returnNothing()); // NULL

var_dump(explicitlyReturnNull()); // NULL
```

## Deklarasi Tipe Data pada Parameter Fungsi

Dalam PHP, kita bisa mendeklarasikan tipe data dari parameter fungsi. Teknik ini biasa disebut dengan *type declaration* atau *type hinting*. Apabila tipe data yang diberikan salah, PHP akan menghasilkan `TypeError` *exception*. Untuk memahami kegunaannya, kita gunakan contoh `createTriangleChars` sebelumnya:

```php
function createTriangleChars($size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

// ⚠️ Jangan dijalankan: perulangan ini tidak akan pernah selesai!
echo createTriangleChars('foo');
```

Kita sengaja memberikan argumen berupa `string` (`foo`) untuk parameter `$size`. PHP membandingkan `$row <= 'foo'` [sebagai *string*](/posts/operator-php/#operator-perbandingan), dan hasilnya selalu `true`. Perulangannya baru terhenti saat memori yang boleh dipakai sudah habis:

```text
Fatal error: Allowed memory size of 134217728 bytes exhausted
```

Pesan ini sama sekali tidak menunjukkan letak kesalahan yang sebenarnya. Sekarang, mari kita terapkan *type declaration* pada parameter `$size`:

```php
function createTriangleChars(int $size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

echo createTriangleChars('foo');
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti berikut:

```text
Uncaught TypeError: createTriangleChars(): Argument #1 ($size) must be of type int, string given
```

Kini penyebabnya langsung terlihat. Berikut daftar tipe data yang dapat kita gunakan untuk *type declaration*:

| Tipe Data                          | Keterangan                             |
| ---------------------------------- | -------------------------------------- |
| `bool`, `int`, `float`, `string`   | Tipe data skalar                       |
| `array`                            | *Array*                                |
| `callable`                         | Data yang bisa dipanggil seperti fungsi |
| `iterable`                         | *Array* atau objek `Traversable`       |
| `object`                           | Objek dari kelas apa saja              |
| Nama kelas / *interface*           | Objek dari kelas tersebut              |
| `self`                             | Objek dari kelas yang sama, hanya untuk metode kelas |
| `mixed`                            | Data apa saja (sejak PHP 8.0)          |

### Nullable dan Union Type

Tambahkan tanda tanya (`?`) di depan tipe data jika sebuah parameter boleh bernilai `null`:

```php
function sayHello(?string $name): string
{
    return 'Hello ' . ($name ?? 'stranger');
}

echo sayHello('Yoda'); // Hello Yoda
echo sayHello(null); // Hello stranger
```

Sejak PHP 8.0 kita juga bisa menuliskan *union type*, yaitu beberapa tipe data yang dipisahkan dengan tanda `|`:

```php
function double(int|float $number): int|float
{
    return $number * 2;
}

var_dump(double(5)); // int(10)
var_dump(double(1.5)); // float(3)
```

> ⚠️ **Nilai default null butuh tipe nullable**
>
> Pada kode lama kita mungkin menemukan parameter seperti `string $name = null`. Sejak PHP 8.4 penulisan seperti ini sudah *deprecated*. Tuliskan sebagai `?string $name = null`.

## Konversi Tipe Data pada Pemberian Argumen

Secara *default*, PHP akan mencoba untuk mengonversi tipe data dari argumen sehingga cocok dengan deklarasi pada parameter. Konversi akan dilakukan apabila argumen dan deklarasi parameternya sama-sama bertipe skalar (`bool`, `int`, `float`, atau `string`). Perhatikan pemanggilan fungsi `createTriangleChars` di bawah ini:

```php
function createTriangleChars(int $size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

echo createTriangleChars('5'); // String
echo createTriangleChars(3.0, '🥝'); // Float
echo createTriangleChars(true, '🍭'); // Boolean
```

Kita memberikan argumen berupa `string`, `float`, dan `boolean` sebagai argumen untuk parameter `$size`—yang seharusnya bertipe `integer`. Meski tipe datanya tidak sesuai, kode di atas bisa dijalankan tanpa ada pesan kesalahan sama sekali.

```shell
🍉
🍉🍉
🍉🍉🍉
🍉🍉🍉🍉
🍉🍉🍉🍉🍉
🥝
🥝🥝
🥝🥝🥝
🍭
```

Ini terjadi karena konversi tipe data berhasil diterapkan pada argumen. Untuk `float`, konversi hanya aman apabila tidak ada pecahan yang hilang. Jika kita memberikan `3.25`, hasilnya tetap `3` namun sejak PHP 8.1 kita akan mendapatkan pesan:

```text
Deprecated: Implicit conversion from float 3.25 to int loses precision
```

Apabila kita memberikan argumen yang bukan bertipe skalar; kita akan mendapatkan `TypeError` *exception*.

```php
echo createTriangleChars([1, 2, 3]); // Uncaught TypeError...
echo createTriangleChars(new DateTime()); // Uncaught TypeError...
```

Argumen bertipe skalar pun dapat menghasilkan `TypeError` *exception* apabila PHP tidak mampu untuk mengonversinya:

```php
echo createTriangleChars('ewok10'); // Uncaught TypeError...
```

### Mencegah Konversi Tipe Data Skalar dengan Mode Strict Typing

Agar argumen bertipe skalar tidak dikonversi secara otomatis oleh PHP, kita dapat mengaktifkan mode *strict typing*:

```php
declare(strict_types=1);

function createTriangleChars(int $size, $character = '🍉')
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

echo createTriangleChars('5'); // Uncaught TypeError...
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah:

```shell
Uncaught TypeError: createTriangleChars(): Argument #1 ($size) must be of type int, string given...
```

> ⚠️ **Untuk argumen, mode strict typing mengikuti file tempat fungsi dipanggil**
>
> Apabila pemanggilan fungsi dan deklarasi fungsi berada pada dua *file* yang berbeda, mode *strict typing* cukup diaktifkan pada *file* di mana fungsi itu dipanggil. Untuk [nilai kembalian](#mencegah-konversi-nilai-kembalian-dengan-mode-strict-typing) berlaku sebaliknya: yang menentukan adalah *file* di mana fungsi itu dideklarasikan.

## Deklarasi Tipe Data pada Kembalian Fungsi

Kita pun dapat mendeklarasikan tipe data kembalian dari sebuah fungsi:

```php
function sum(int $number1, int $number2): int
{
    return $number1 + $number2;
}

var_dump(sum(10, 5)); // int(15)
var_dump(sum(10, -3)); // int(7)
```

Apabila kita mencoba untuk mengembalikan tipe data yang tidak sesuai, kita akan mendapatkan `TypeError` *exception*.

```php
function sum(int $number1, int $number2): int
{
    // Mengembalikan array.
    return [1, 2];
}

var_dump(sum(10, 5));
```

Pada contoh kode di atas kita mengembalikan nilai berupa `array`—bukan `integer` sebagaimana mestinya. Apabila dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah:

```shell
Uncaught TypeError: sum(): Return value must be of type int, array returned
```

Semua tipe data yang bisa digunakan untuk parameter, termasuk *nullable* dan *union type*, juga bisa digunakan untuk kembalian fungsi. Selain itu ada beberapa tipe data yang hanya bisa digunakan untuk kembalian:

| Tipe Data | Keterangan                                                            |
| --------- | --------------------------------------------------------------------- |
| `void`    | Fungsi tidak mengembalikan apa-apa                                    |
| `static`  | Objek dari kelas yang dipanggil, hanya untuk metode kelas (sejak PHP 8.0) |
| `never`   | Fungsi tidak pernah selesai, misalnya karena selalu memanggil `exit` (sejak PHP 8.1) |

### Fungsi dengan Kembalian Void

Mendeklarasikan fungsi dengan kembalian `void`, menandakan fungsi tersebut tidak mengembalikan apa-apa.

```php
function returnNothing(): void
{
    //
}

var_dump(returnNothing()); // Null
```

Fungsi yang dideklarasikan dengan kembalian `void` bahkan tidak boleh secara eksplisit mengembalikan `null`:

```php
function explicitlyReturnNull(): void
{
    return null;
}

var_dump(explicitlyReturnNull());
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah:

```text
Fatal error: A void function must not return a value (did you mean "return;" instead of "return null;"?)
```

### Mewajibkan Nilai Kembalian Digunakan

Kadang kita lupa menggunakan nilai kembalian dari sebuah fungsi. Sejak PHP 8.5, kita bisa menambahkan `#[\NoDiscard]` di atas deklarasi fungsi agar PHP mengingatkan kita:

```php
#[\NoDiscard]
function applyDiscount(float $total, float $discount): float
{
    return $total - ($total * $discount);
}

$total = applyDiscount(100, 0.1); // 90

applyDiscount(100, 0.1); // Akan menghasilkan pesan warning.
```

Pemanggilan fungsi yang terakhir tidak ada gunanya karena hasilnya tidak disimpan ataupun dicetak. PHP akan menampilkan pesan berikut:

```text
Warning: The return value of function applyDiscount() should either be used or intentionally ignored by casting it as (void)
```

## Konversi Tipe Data pada Kembalian Fungsi

Sama seperti argumen, secara *default* PHP akan mencoba mengonversi nilai kembalian yang tipe datanya tidak sesuai dengan apa yang dideklarasikan. Konversi hanya akan dilakukan apabila deklarasi dan nilai kembalian sama-sama bertipe skalar (`bool`, `int`, `float`, atau `string`). Perhatikan contoh-contoh berikut:

```php
function getSomeBool(): bool
{
    return 'foo';
}

var_dump(getSomeBool()); // bool(true)

function getSomeInt(): int
{
    return '-12';
}

var_dump(getSomeInt()); // int(-12)

function getSomeString(): string
{
    return 7890;
}

var_dump(getSomeString()); // string(4) "7890"
```

Ketiga fungsi di atas mengembalikan nilai dengan tipe data yang sesuai—meski *statement* `return` di dalam fungsi sebetulnya mengembalikan nilai dengan tipe data yang keliru. Seperti pada argumen, mengembalikan nilai pecahan seperti `'-12.75'` untuk `int` akan menghasilkan pesan *deprecated*.

Apabila *statement* `return` di dalam fungsi mengembalikan nilai yang bukan bertipe skalar, PHP tidak akan melakukan konversi dan kita akan mendapatkan `TypeError` *exception*.

```php
function getSomeBool(): bool
{
    // Mengembalikan array.
    return [true];
}

var_dump(getSomeBool());
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah:

```shell
Uncaught TypeError: getSomeBool(): Return value must be of type bool, array returned
```

Meski kita mengembalikan nilai bertipe skalar, tapi apabila PHP tidak dapat mengonversinya, kita juga akan mendapatkan `TypeError` *exception*.

```php
function getSomeInt(): int
{
    return 'ewok10';
}

var_dump(getSomeInt());
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah:

```shell
Uncaught TypeError: getSomeInt(): Return value must be of type int, string returned
```

### Mencegah Konversi Nilai Kembalian dengan Mode Strict Typing

Apabila mode *strict typing* diaktifkan, PHP pun tidak akan mengonversi nilai kembalian yang tipe datanya tidak cocok dengan deklarasi. Mode ini harus diaktifkan pada *file* di mana fungsi tersebut dideklarasikan.

```php
declare(strict_types=1);

function getSomeInt(): int
{
    return 10.5;
}

var_dump(getSomeInt());
```

Apabila kode di atas dijalankan, kita akan mendapatkan pesan kesalahan seperti di bawah ini:

```shell
Uncaught TypeError: getSomeInt(): Return value must be of type int, float returned
```

## Latihan Fungsi

Sebagai latihan, implementasikan kembali fungsi `createTriangleChars`, lengkap dengan deklarasi tipe data untuk parameter dan nilai kembaliannya juga. Simpan *file* latihan dengan nama `17_functions.php`.

```php
<?php

declare(strict_types=1);

function createTriangleChars(int $size, string $character = '🍉'): string
{
    $chars = '';

    for ($row = 1; $row <= $size; $row++) {
        for ($col = 0; $col < $row; $col++) {
            $chars .= $character;
        }

        $chars .= "\n";
    }

    return $chars;
}

echo createTriangleChars(5);
echo "\nTWO TRIANGLES\n\n";
echo createTriangleChars(3, '🥝');
```

## Rangkuman Fungsi

Dari bagian ini, dapat kita simpulkan beberapa hal:

* Fungsi dapat memberikan nilai kembalian kepada pemanggilnya.
* Kita dapat mendeklarasikan tipe data dari parameter dan kembalian sebuah fungsi.
* Tambahkan `?` di depan tipe data jika nilainya boleh `null`, dan gunakan `|` untuk menggabungkan beberapa tipe data.
* Secara *default* PHP akan mencoba untuk mengonversi tipe data dari argumen dan nilai kembalian sebuah fungsi yang tidak sesuai dengan deklarasinya (berlaku untuk deklarasi tipe data skalar saja).
* Kita dapat mengaktifkan mode *strict typing* agar PHP tidak mencoba untuk mengonversi tipe data dari argumen dan nilai kembalian sebuah fungsi.
