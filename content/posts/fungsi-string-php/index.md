---
languageCode: id
title: "Bekerja dengan String dalam PHP"
date: 2018-04-27T10:11:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Kumpulan fungsi string PHP yang paling sering digunakan: strlen, trim, substr, str_contains, str_replace, sprintf, explode, dan implode."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Berikut adalah sejumlah fungsi-fungsi bawaan PHP yang dapat kita gunakan untuk bekerja dengan *string*. Tidak semua fungsi *string* disajikan di sini, cek dokumentasi resmi PHP untuk melihat daftar lengkapnya: [String Functions](https://www.php.net/manual/en/ref.strings.php).

*Ini adalah bagian 11 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

> 💡 **Cara membaca deklarasi fungsi**
>
> Setiap fungsi pada bagian ini disertai dengan deklarasinya, misalnya `strlen(string $string): int`. Artinya, fungsi `strlen` menerima satu argumen bertipe `string` dan mengembalikan `integer`. Parameter yang memiliki nilai *default* bersifat opsional.

## Menghitung Jumlah Karakter dalam String

Untuk menghitung panjang sebuah *string*, gunakan fungsi [`strlen`](https://www.php.net/manual/en/function.strlen.php):

```text
strlen(string $string): int
```

Perhatikan contoh-contoh berikut:

```php
var_dump(strlen('Hello World!')); // 12

// String kosong.
var_dump(strlen('')); // 0

// String berisi 1 spasi.
var_dump(strlen(' ')); // 1

// String dengan karakter emoji.
var_dump(strlen('😅')); // 4
```

Perhatikan contoh terakhir. `strlen` menghitung jumlah *byte*, bukan jumlah karakter. Huruf biasa hanya membutuhkan 1 *byte*, sementara emoji atau huruf seperti `ä` membutuhkan lebih. Untuk menghitung jumlah karakternya, gunakan [`mb_strlen`](https://www.php.net/manual/en/function.mb-strlen.php):

```php
var_dump(mb_strlen('😅')); // 1
var_dump(mb_strlen('äöü')); // 3
```

> 💡 **Fungsi dengan awalan mb_**
>
> Fungsi-fungsi dengan awalan `mb_` (*multibyte*) berasal dari ekstensi [`mbstring`](https://www.php.net/manual/en/book.mbstring.php). Hampir setiap fungsi *string* yang akan kita pelajari memiliki pasangannya, seperti `mb_substr` atau `mb_strpos`. Gunakan fungsi-fungsi ini jika teksnya bisa berisi karakter selain huruf A–Z, misalnya nama orang. Jika kamu menginstal PHP dengan `winget` di Windows, [aktifkan dulu ekstensi ini](/posts/cara-menginstal-php/#menginstal-php-di-windows).

## Mengubah String ke Huruf Kecil atau Besar

Untuk mengubah *string* ke huruf kecil, gunakan fungsi [`strtolower`](https://www.php.net/manual/en/function.strtolower.php). Sementara untuk mengubahnya ke dalam huruf besar, gunakan fungsi [`strtoupper`](https://www.php.net/manual/en/function.strtoupper.php).

```text
strtolower(string $string): string

strtoupper(string $string): string
```

Perhatikan contoh-contoh penggunaannya:

```php
echo strtolower('FOO bar Baz'); // foo bar baz

echo strtoupper('FOO bar Baz'); // FOO BAR BAZ
```

Untuk membuat karakter pertama saja yang menjadi huruf besar, gunakan fungsi [`ucfirst`](https://www.php.net/manual/en/function.ucfirst.php):

```php
echo ucfirst('foo bar baz'); // Foo bar baz
```

Kita bisa juga menggunakan fungsi [`ucwords`](https://www.php.net/manual/en/function.ucwords.php) untuk mengubah karakter pertama pada setiap kata menjadi huruf besar.

```php
echo ucwords('foo bar baz'); // Foo Bar Baz
```

Perlu diperhatikan bahwa `strtolower` dan `strtoupper` hanya mengubah huruf A sampai Z. Karakter lain seperti huruf dengan umlaut (`äöü`) tidak akan berubah:

```php
echo strtoupper('äöü'); // äöü
```

Solusinya, kita dapat menggunakan fungsi [`mb_strtolower`](https://www.php.net/manual/en/function.mb-strtolower.php) atau [`mb_strtoupper`](https://www.php.net/manual/en/function.mb-strtoupper.php):

```php
echo mb_strtolower('ÄÖÜ'); // äöü

echo mb_strtoupper('äöü'); // ÄÖÜ
```

## Menghapus Spasi dari Awal dan Akhir String

Untuk menghapus spasi (atau karakter lainnya) dari awal dan akhir sebuah *string*, gunakan fungsi [`trim`](https://www.php.net/manual/en/function.trim.php):

```text
trim(string $string, string $characters = " \n\r\t\v\0"): string
```

* `$string`: *String* yang akan diproses.
* `$characters`: Daftar karakter yang akan dihapus dari awal dan akhir sebuah *string*. Secara *default* berisi spasi, tab, dan baris baru.

```php
// string(12) "Hello World!"
var_dump(trim(' Hello World! '));

// string(12) "Hello World!"
var_dump(trim(" \tHello World!\n\n  "));

// Bisa juga digunakan untuk menghapus karakter lainnya.
// string(7) "foo/bar"
var_dump(trim('/foo/bar/', '/'));
```

Untuk menghapus dari sisi kiri saja, kita bisa menggunakan fungsi [`ltrim`](https://www.php.net/manual/en/function.ltrim.php):

```php
// string(13) "Hello World! "
var_dump(ltrim(' Hello World! '));

// string(8) "foo/bar/"
var_dump(ltrim('/foo/bar/', '/'));
```

Sementara untuk menghapus sisi kanan saja, kita bisa gunakan [`rtrim`](https://www.php.net/manual/en/function.rtrim.php):

```php
// string(13) " Hello World!"
var_dump(rtrim(' Hello World! '));

// string(8) "/foo/bar"
var_dump(rtrim('/foo/bar/', '/'));
```

## Mengulang String

Kita dapat mengulang sebuah *string* dengan jumlah tertentu menggunakan fungsi [`str_repeat`](https://www.php.net/manual/en/function.str-repeat.php):

```text
str_repeat(string $string, int $times): string
```

* `$string`: *String* yang ingin kita ulang.
* `$times`: Jumlah perulangan.

```php
echo str_repeat('🥝', 5); // 🥝🥝🥝🥝🥝

echo str_repeat('burger 🍔 ', 3); // burger 🍔 burger 🍔 burger 🍔
```

## Mengambil Bagian dari String

Kita dapat mengambil bagian dari sebuah *string* dengan menggunakan fungsi [`substr`](https://www.php.net/manual/en/function.substr.php):

```text
substr(string $string, int $offset, ?int $length = null): string
```

* `$string`: Data *string* yang digunakan.
* `$offset`: Posisi karakter awal yang akan diambil. Posisi awal dimulai dari `0`.
* `$length`: Jumlah karakter yang akan diambil. Bila tidak diberikan, *string* akan diambil dari posisi `$offset` sampai akhir.

```php
echo substr('Hello World!', 6); // World!

echo substr('Hello World!', 6, 3); // Wor

// Dapat menggunakan $offset negatif: dihitung dari akhir string.
echo substr('Hello World!', -5, 4); // orld
```

## Mengecek Isi String

Untuk mengecek apakah sebuah *string* mengandung teks tertentu, gunakan fungsi [`str_contains`](https://www.php.net/manual/en/function.str-contains.php). Ada juga [`str_starts_with`](https://www.php.net/manual/en/function.str-starts-with.php) dan [`str_ends_with`](https://www.php.net/manual/en/function.str-ends-with.php) untuk mengecek bagian awal dan akhirnya. Ketiga fungsi ini tersedia sejak PHP 8.0:

```php
var_dump(str_contains('foo bar', 'bar')); // bool(true)
var_dump(str_contains('foo bar', 'BAR')); // bool(false), case sensitive

var_dump(str_starts_with('foo bar', 'foo')); // bool(true)
var_dump(str_ends_with('photo.jpg', '.jpg')); // bool(true)
```

## Mencari String

Jika kita juga membutuhkan posisi dari teks yang dicari, gunakan fungsi [`strpos`](https://www.php.net/manual/en/function.strpos.php):

```text
strpos(string $haystack, string $needle, int $offset = 0): int|false
```

* `$haystack`: *String* yang menjadi sumber pencarian.
* `$needle`: *String* yang dicari pada `$haystack`.
* `$offset`: Posisi awal pencarian. Secara *default* bernilai `0` yang artinya pencarian dimulai dari karakter pertama.

Fungsi `strpos` ini akan mengembalikan posisi dari *string* yang dicari. Apabila *string* yang dicari ditemukan lebih dari satu kali, fungsi ini hanya akan mengembalikan posisi temuan yang pertama.

> ⚠️ Perlu diingat bahwa posisi karakter dimulai dari `0`. Apabila *string* yang dicari tidak ditemukan, fungsi ini akan mengembalikan *boolean* `false`. Karena `0 == false` bernilai `true`, selalu gunakan `===` atau `!==` saat mengecek hasilnya.

```php
var_dump(strpos('foo bar', 'bar')); // int(4)

// 0 berarti di awal string.
var_dump(strpos('foo bar', 'foo')); // int(0)

// false berarti pencarian tidak ditemukan.
var_dump(strpos('foo bar', 'baz')); // bool(false)

// Akan mengembalikan temuan yang pertama.
var_dump(strpos('foo bar bar', 'bar')); // int(4)

// Pencarian "bar" dimulai dari posisi ke-5 (huruf ke-6).
var_dump(strpos('foo bar bar', 'bar', 5)); // int(8)
```

Fungsi `strpos` bersifat *case sensitive*. Untuk melakukan pencarian *string* tanpa memedulikan besar-kecilnya huruf, gunakan fungsi [`stripos`](https://www.php.net/manual/en/function.stripos.php):

```php
var_dump(strpos('foo bar', 'BAR')); // bool(false)

var_dump(stripos('foo bar', 'BAR')); // int(4)
```

## Mengganti Bagian dari String

Untuk mencari dan mengganti bagian tertentu dari sebuah *string*, kita dapat menggunakan fungsi [`str_replace`](https://www.php.net/manual/en/function.str-replace.php):

```text
str_replace(
    array|string $search,
    array|string $replace,
    array|string $subject,
    int &$count = null
): array|string
```

* `$search`: Bagian dari *string* yang dicari. Bisa berupa *array* jika kita ingin mencari lebih dari satu bagian.
* `$replace`: *String* atau *array* yang digunakan untuk mengganti bagian yang ditentukan oleh parameter `$search`.
* `$subject`: *String* atau *array* dari *string* yang akan dicari dan digantikan bagiannya.
* `$count`: Parameter opsional yang bila diberikan akan berisi jumlah penggantian yang dilakukan.

```php
echo str_replace('foo', 'fuuu', 'foo bar foo bar'); // fuuu bar fuuu bar

// Mencari dan mengganti dua nilai sekaligus.
// Output: I eat 🥗 and 🥦
echo str_replace(['🍟', '🍔'], ['🥦', '🥗'], 'I eat 🍔 and 🍟');

// Output: I eat 🍉 and 🍉
echo str_replace(['🍟', '🍔'], '🍉', 'I eat 🍔 and 🍟');

// Bila array $replace lebih sedikit dari $search
// Output: I eat  and 🍉
echo str_replace(['🍟', '🍔'], ['🍉'], 'I eat 🍔 and 🍟');

// Mencari dan mengganti dari array string.
$orders = [
    "I'll have 🍔 and 🍌",
    "I'll have 🍔 and 🍟",
];

$healthyOrders = str_replace(['🍟', '🍔'], ['🥦', '🥗'], $orders);

print_r($healthyOrders);

// Array
// (
//     [0] => I'll have 🥗 and 🍌
//     [1] => I'll have 🥗 and 🥦
// )
```

Berikan argumen opsional `$count` untuk mencari tahu jumlah penggantian yang dilakukan. Perhatikan bahwa `$count` diberikan dengan *pass by reference*.

```php
$totalReplacements = 0;

str_replace('foo', 'fuuu', 'foo bar foo bar', $totalReplacements);

var_dump($totalReplacements); // int(2)
```

Fungsi `str_replace` bersifat *case-sensitive*, untuk melakukan operasi tanpa memedulikan besar-kecilnya huruf, gunakan `str_ireplace`:

```php
echo str_replace('foo', 'fuuu', 'foo bar FOO bar'); // fuuu bar FOO bar

echo str_ireplace('foo', 'fuuu', 'foo bar FOO bar'); // fuuu bar fuuu bar
```

## Membuat String dengan Format Tertentu

Kita dapat membuat *string* yang mengikuti format tertentu dengan menggunakan fungsi [`sprintf`](https://www.php.net/manual/en/function.sprintf.php):

```text
sprintf(string $format, mixed ...$values): string
```

* `$format`: Format *string* yang akan dihasilkan. Kita dapat menentukan format yang digunakan untuk mencetak nilai-nilai yang diberikan pada `$values`. Setiap format data didahului dengan tanda persen (`%`) dan diikuti oleh satu atau beberapa elemen dengan urutan seperti berikut:
    1. **Sign specifier** (`+`): Jika ingin menampilkan tanda positif atau negatif pada sebuah angka (opsional).
    2. **Padding specifier**: Karakter yang ingin digunakan untuk mengisi kekurangan karakter pada data. Karakter harus didahului oleh kutip tunggal, kecuali `0` dan spasi: `%05d` misalnya. Opsional dengan nilai *default* berupa spasi.
    3. **Alignment specifier**: Untuk menentukan apakah data ditampilkan rata kiri atau rata kanan. Secara *default* rata kanan akan digunakan, untuk rata kiri gunakan tanda `-` (opsional).
    4. **Width specifier**: Jumlah karakter minimum yang digunakan untuk menampilkan data. Kekurangan karakter akan diisi oleh **padding specifier** (opsional).
    5. **Precision specifier**: Berupa titik (`.`) yang kemudian diikuti oleh bilangan cacah. Nilai bilangan ini menentukan jumlah digit presisi yang digunakan untuk menampilkan data *float*. Bila data berupa *string*, ia akan menjadi jumlah karakter maksimum (opsional).
    6. **Type specifier**: Menentukan tipe untuk data `$values` yang diberikan. Cek tabel di bawah untuk melihat daftar lengkapnya.
* `$values`: Nilai-nilai yang akan diberikan pada format *string*.

| Type | Dikonversi menjadi | Ditampilkan sebagai                            |
| ---- | ------------------ | ---------------------------------------------- |
| `%`  |           | Karakter persen                                         |
| `b`  | *integer* | Angka biner                                             |
| `c`  | *integer* | Karakter ASCII dengan nilai yang setara                 |
| `d`  | *integer* | Bilangan desimal (*signed*)                             |
| `e`  | *float*   | Notasi eksponensial                                     |
| `E`  | *float*   | Notasi eksponensial dengan huruf besar                  |
| `f`  | *float*   | Bilangan pecahan (mengikuti konfigurasi *locale*)       |
| `F`  | *float*   | Bilangan pecahan (tidak mengikuti konfigurasi *locale*) |
| `g`  | *float*   | Menggunakan `%e` atau `%f` tergantung besar nilainya    |
| `G`  | *float*   | Menggunakan `%E` atau `%F` tergantung besar nilainya    |
| `h`  | *float*   | Seperti `g`, tapi tidak mengikuti konfigurasi *locale*  |
| `H`  | *float*   | Seperti `G`, tapi tidak mengikuti konfigurasi *locale*  |
| `o`  | *integer* | Angka oktal                                             |
| `s`  | *string*  | *String*                                                |
| `u`  | *integer* | Bilangan desimal (*unsigned*)                           |
| `x`  | *integer* | Bilangan heksadesimal dengan huruf kecil                |
| `X`  | *integer* | Bilangan heksadesimal dengan huruf besar                |

```php
$quantity = 2;
$item = 'Millennium Falcon';
$total = 1500750.5;

// Output: Total for 2 Millennium Falcon: 1500750.50
echo sprintf("Total for %d %s: %.2f\n", $quantity, $item, $total);

// Data dikonversi sesuai tabel di atas.
// Output: Price: 150
echo sprintf("Price: %d\n", '150 ewok');

// Menggunakan type "g".
echo sprintf("%g\n", 150000); // 150000
echo sprintf("%g\n", 1500000); // 1.5e+6
```

Contoh penggunaan *precision specifier*:

```php
echo sprintf("Price: %.2f\n", 150.76); // Price: 150.76

// Untuk string, precision specifier menjadi batas maksimum karakter.
echo sprintf("Item: %.10s\n", 'Millennium Falcon'); // Item: Millennium
```

Contoh penggunaan *sign specifier*:

```php
echo sprintf("Temperature: %+.1f °C\n", 30.56); // Temperature: +30.6 °C

echo sprintf("Temperature: %+.1f °C\n", -11.72); // Temperature: -11.7 °C
```

Contoh penggunaan *width specifier*:

```php
echo sprintf("Temperature: %+10.1f °C\n", 30.56);
echo sprintf("Temperature: %+10.1f °C\n", -11.72);

// Temperature:      +30.6 °C
// Temperature:      -11.7 °C
```

Contoh penggunaan *padding specifier*:

```php
echo sprintf("Price: %'.10.2f\n", 100);
echo sprintf("Price: %'_10.2f\n", 200);

// Price: ....100.00
// Price: ____200.00
```

Contoh penggunaan *alignment specifier*:

```php
echo sprintf("Price: %'.10.2f\n", 100); // Rata kanan tak perlu alignment specifier
echo sprintf("Price: %'.-10.2f\n", 200); // Rata kiri gunakan tanda minus

// Price: ....100.00
// Price: 200.00....
```

Fungsi `sprintf` hanya akan mengembalikan format *string*. Untuk mencetaknya langsung, kita bisa gunakan fungsi [`printf`](https://www.php.net/manual/en/function.printf.php):

```php
printf("Temperature: %+10.1f °C\n", 30.56);
printf("Temperature: %+10.1f °C\n", -11.72);

// Temperature:      +30.6 °C
// Temperature:      -11.7 °C
```

## Memecah String ke Dalam Array

Kita dapat menggunakan fungsi [`explode`](https://www.php.net/manual/en/function.explode.php) untuk memecah sebuah *string* ke dalam *array*.

```text
explode(string $separator, string $string, int $limit = PHP_INT_MAX): array
```

* `$separator`: Satu atau beberapa karakter yang ingin kita gunakan untuk memecah *string*.
* `$string`: *String* yang ingin kita pecah ke dalam *array*.
* `$limit`: Parameter opsional untuk membatasi jumlah elemen *array* yang dihasilkan.

Misalnya kita ingin memecah sebuah kalimat ke dalam *array* dari kata-kata:

```php
$words = explode(' ', 'I am your Father.');

print_r($words);

// Array
// (
//     [0] => I
//     [1] => am
//     [2] => your
//     [3] => Father.
// )
```

Contoh lainnya adalah untuk mengubah sebuah *string* yang berisi *comma separated list*:

```php
$characters = explode(',', 'Yoda,Mace Windu,Kenobi');

print_r($characters);

// Array
// (
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kenobi
// )
```

## Menggabungkan Array Menjadi String

Fungsi [`implode`](https://www.php.net/manual/en/function.implode.php) merupakan kebalikan dari fungsi `explode`. Fungsi ini digunakan untuk menggabungkan sebuah *array* menjadi *string*:

```text
implode(string $separator, array $array): string
```

* `$separator`: *String* yang digunakan untuk menyatukan *array*.
* `$array`: *Array* yang ingin dijadikan *string*.

```php
$characters = [
    'Yoda',
    'Mace Windu',
    'Kenobi',
];

echo implode(',', $characters); // Yoda,Mace Windu,Kenobi
```

## Mengubah Baris Baru menjadi Tag br

Baris baru dalam dokumen HTML direpresentasikan oleh tag `<br>`. Untuk mengubah baris baru dalam sebuah *string* (`\n`) menjadi tag `<br>`, kita dapat menggunakan fungsi [`nl2br`](https://www.php.net/manual/en/function.nl2br.php):

```text
nl2br(string $string, bool $use_xhtml = true): string
```

* `$string`: *String* yang akan diubah baris barunya.
* `$use_xhtml`: Parameter opsional untuk menentukan apakah harus menggunakan tag yang cocok dengan standar XHTML atau tidak.

```php
echo nl2br("Do or do not\nThere is no try");
// Do or do not<br />
// There is no try

// Tidak menggunakan standar XHTML.
echo nl2br("Do or do not\nThere is no try", false);
// Do or do not<br>
// There is no try
```

## Membalikkan Sebuah String

Untuk membalikkan sebuah *string*, kita dapat menggunakan fungsi [`strrev`](https://www.php.net/manual/en/function.strrev.php):

```php
echo strrev('Hello World!'); // !dlroW olleH
```

Hati-hati menggunakan fungsi ini, karena ia tidak bisa menangani karakter *multibyte* seperti emoji.

```php
echo strrev('Hello 😅'); // ���� olleH
```

Untuk *string* seperti ini, pecah dulu menjadi *array* karakter dengan [`mb_str_split`](https://www.php.net/manual/en/function.mb-str-split.php). Setelah itu balik urutannya, lalu gabungkan kembali:

```php
echo implode('', array_reverse(mb_str_split('Hello 😅'))); // 😅 olleH
```

## Rangkuman String

Dari bagian ini kita bisa simpulkan beberapa poin berikut:

* Fungsi seperti `strlen` dan `strrev` bekerja pada *byte*. Gunakan fungsi berawalan `mb_` jika teksnya bisa berisi emoji atau huruf dengan aksen.
* Gunakan `str_contains`, `str_starts_with`, dan `str_ends_with` untuk mengecek isi sebuah *string*.
* `strpos` mengembalikan posisi teks yang dicari, atau `false` jika tidak ditemukan. Cek hasilnya dengan `===` atau `!==`.
* `explode` memecah *string* menjadi *array*, sementara `implode` menggabungkan *array* menjadi *string*.
