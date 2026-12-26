---
languageCode: id
title: "Syntax Dasar, Variable, dan Konstanta PHP"
date: 2018-04-27T10:02:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Pelajari cara menulis komentar, aturan penamaan dan cakupan variable, serta cara mendeklarasikan konstanta dalam PHP."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian ini kita akan belajar aturan dasar penulisan kode atau *syntax* PHP: cara menuliskan komentar, menyimpan data dalam *variable*, dan mendeklarasikan konstanta.

*Ini adalah bagian 2 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Pengetahuan Dasar Syntax PHP

### Komentar dalam PHP

*Comment* atau komentar adalah bagian yang tidak diikutsertakan dalam eksekusi sebuah program. Ia bertujuan sebagai catatan atau pengingat untuk pengembang.

Umumnya ia digunakan untuk:

* Menjelaskan alur program yang rumit.
* Justifikasi atau alasan mengapa kita menerapkan suatu algoritma atau solusi tertentu.
* Sebagai dokumentasi untuk sebuah kelas atau fungsi (akan kita bahas nanti).

Dalam PHP sendiri, komentar bisa satu baris ataupun lebih. Untuk komentar satu baris yang pendek, gunakan dua garis miring: `//`

```php
// Bisa dalam baris tersendiri.
echo 'Hello, World 🌏';

echo 'Hello, Tatooine 👽'; // Atau sebaris dengan kode.
```

Untuk komentar satu baris, PHP juga mendukung komentar *ala shell-style* dengan tanda pagar: `#`. Pun begitu umumnya *developer* PHP jarang menggunakannya.

```php
# Komentar ala shell-style.
echo 'Hello, Alderaan 👋';

echo 'Hello, Dagobah 🤺'; # Jarang digunakan developer PHP.
```

> 💡 Sejak PHP 8.0, tanda `#[` memiliki arti lain: ia menandai awal dari sebuah [*attribute*](https://www.php.net/manual/en/language.attributes.overview.php), bukan komentar.

Bila komentarnya cukup panjang, kita bisa menuliskannya dalam beberapa baris; mengapitnya dengan tanda `/*` dan `*/`:

```php
/* Contoh komentar multi-baris.
Gunakan jika kamu harus menuliskan komentar yang panjang. */
echo 'Hello, Naboo 👸🏻';
```

Komentar multi-baris ini umumnya digunakan untuk mendokumentasikan suatu kelas atau metode seperti berikut:

```php
/**
 * Get the version number of the application.
 *
 * @return string
 */
function version(): string
{
    return '1.0.0';
}
```

> 🎨 **Hati-hati dalam menuliskan komentar!**
>
> Meski berguna sebagai catatan atau pengingat, komentar pada kode bisa jadi sebuah indikasi kurangnya tingkat *readability* (keterbacaan) dari kode yang kita tulis. Kode yang baik harus mudah dibaca dan mudah dipahami tujuannya, meski tanpa komentar.
>
> Baca lebih lanjut di buku [Clean Code](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882) karya Robert C. Martin. Buku ini sangat direkomendasikan untuk para *programmer*. Salah satu bahasannya adalah tentang penggunaan komentar.

![Comment is not necessary](comment-is-not-necessary.gif)

### PHP itu Case Insensitive, Tapi

Hampir semua penulisan *syntax* pada PHP itu *case insensitive*—huruf kecil atau huruf besar tidak berpengaruh. Mulai dari *keywords* (seperti `echo`, `if`, `for`, dan lainnya), nama-nama fungsi, hingga nama-nama kelas; semuanya *case insensitive*. Perhatikan ragam penulisan kode-kode berikut (tak perlu khawatir jika kodenya tidak dimengerti).

```php
echo 'Hello, World!';
EcHo 'Hello, World!'; // Hasilnya sama-sama valid.

echo strtoupper('Huruf Besar'); // Fungsi mengubah ke huruf besar.
echo StrToUPPer('Huruf Besar'); // Nama fungsi case insensitive.

$dateTime1 = new DateTime(); // Kelas untuk tanggal dan waktu.
$dateTime2 = new dATeTiMe(); // Nama kelas pun case insensitive.

echo $dateTime1->getTimestamp(); // Metode untuk mendapatkan unix timestamp.
echo $dateTime2->GetTiMEsTAmp(); // Nama metode pun case insensitive.
```

Tapi lain halnya dengan *variable*. *Variable* pada PHP itu *case sensitive*—di mana besar kecilnya huruf berpengaruh. Begitu pula dengan nama [konstanta](#konstanta-dalam-php).

```php
$message = 'Hello, World!';

echo $message; // Berhasil mencetak output tanpa pesan error.
echo $mEssAge; // Warning: Undefined variable $mEssAge
```

> 🎨 **Konsistensi dalam penulisan kode itu penting**
>
> Meski hampir semua *syntax* dalam PHP itu *case insensitive*. Konsistensi penulisan besar-kecilnya huruf juga penting. Untuk *keywords* seperti `echo` juga fungsi-fungsi bawaan seperti `strtoupper()`, selalu gunakan huruf kecil. Untuk nama-nama kelas, gunakan *studly caps* seperti `DateTime`. Sementara untuk nama *method*, gunakan *camel case* seperti `getTimestamp()`.
>
> Komunitas PHP sendiri memiliki standar penulisan kode yang dituangkan dalam panduan: [PSR-1](https://www.php-fig.org/psr/psr-1/) dan [PER Coding Style](https://www.php-fig.org/per/coding-style/). PER Coding Style merupakan penerus dari PSR-2 dan PSR-12.

### Latihan Dasar Syntax PHP

Sebagai latihan buatlah *file* baru dengan nama `03_basic_syntax.php` lalu ketikkan kode berikut:

```php
<?php
// 03_basic_syntax.php

// This is a one-line comment.
echo 'Hello, World 🌏'; // Comment can be inline right after the code.

# This is shell-style comment example.
# The following code proves that PHP keyword is case insensitive.
ECHO 'HELLO SUN 🌞';

/*
This is a multiple-lines comment example.
PHP keywords are case-insensitive, but a variable name is not!
Thus $message and $MESSAGE are two different variables.
*/
$message = 'hello lower case!';
$MESSAGE = 'HELLO UPPER CASE!';

echo $message;
echo $MESSAGE;
```

Perhatikan kembali tiga cara penulisan komentar di atas. Cermati juga bahwa nama *variable* bersifat *case-sensitive*.

### Rangkuman Komentar dan Case Sensitivity dalam PHP

Dari subbab ini kita bisa menyimpulkan poin-poin berikut:

1. Komentar tidak diikutsertakan dalam eksekusi kode.
2. Dalam PHP ada tiga cara untuk menuliskan komentar: dengan tanda `//`, *shell-style* dengan tanda `#`, serta `/*...*/` untuk komentar multi-baris.
3. Hati-hati dalam menuliskan komentar, karena ia bisa menjadi indikasi rendahnya tingkat *readability* dari kode yang kita tuliskan.
4. *Keyword*, nama fungsi, dan nama kelas dalam PHP itu *case-insensitive*. Sementara nama *variable* dan konstanta itu *case-sensitive*.
5. Meski PHP *case-insensitive*, konsistensi dalam penulisan kode itu sangat penting. Selalu gunakan huruf kecil untuk *keyword* atau fungsi-fungsi bawaan PHP, gunakan *studly caps* untuk nama kelas dan *camel case* untuk nama metode.

## Variable dalam PHP

*Variable* berfungsi untuk menampung sebuah informasi atau data. Data yang ditampung bisa beragam macamnya: *string*, angka, larik dan lainnya (akan kita bahas di bab selanjutnya). Dalam PHP tidak ada *syntax* khusus untuk mendeklarasikan sebuah *variable*, kita cukup mengawali nama *variable* dengan tanda dolar (`$`).

```php
$name = 'Luke Skywalker'; // Variable menampung data string berupa nama.

$price = 15000.5; // Variable menampung data angka berupa harga.

$phpIsAwesome = true; // Variable menampung data boolean.

$oddNumbers = [1, 9, 7]; // Variable menampung larik angka-angka ganjil.
```

Dan sesuai dengan namanya, nilai dari *variable* bisa diubah:

```php
$name = 'Anakin Skywalker';

$name = 'Luke Skywalker'; // Nilai variable bisa diubah.

$name = 11; // Bahkan bisa diubah dengan tipe data lainnya.
```

> 🎨 **Tulislah kode dalam Bahasa Inggris**
>
> Usahakan untuk selalu menggunakan Bahasa Inggris dalam menulis kode; mulai dari nama *variable*, nama kelas, hingga komentar. *Keyword* serta fungsi-fungsi bawaan PHP pun ditulis dalam Bahasa Inggris. Dengan begitu kode yang kita buat akan terbaca lebih natural karena menggunakan satu bahasa yang sama. Istilah-istilah teknis pun umumnya lebih mudah dipahami jika ditulis dalam Bahasa Inggris.
>
> Contoh kode-kode pada tutorial ini pun akan menggunakan Bahasa Inggris.

### Menuliskan Nama Variable

Untuk penamaan *variable* sendiri, kita bisa menggunakan huruf, angka atau *underscore* (`_`). Namun nama *variable* tidak boleh didahului oleh angka.

```php
// Nama variable valid dengan huruf, angka & underscore.
$R2_D2_Voice = 'beep beep';

// Nama variable boleh diawali dengan underscore.
$_yoda = 'Do or do not. There is no try';

// Nama variable hanya boleh didahului huruf atau underscore.
// Akan membuahkan syntax error 😜
$1direction = 'story of my life';
```

#### ⚠️ Nama variable case sensitive

Perlu diingat bahwa nama *variable* dalam PHP bersifat *case sensitive*—di mana besar-kecilnya huruf berpengaruh. Dengan begitu `$name`, `$NAME` atau `$Name` adalah tiga buah *variable* yang berbeda.

```php
$name = 'Anakin Skywalker';

// Warning: Undefined variable $NAME
echo $NAME;

// Warning: Undefined variable $Name
echo $Name;
```

#### 💡 *Camel Case* vs *Snake Case*

Umumnya *developer* PHP menuliskan nama *variable* dengan gaya *camel case* atau *snake case*:

```php
// Contoh camel case.
$shipName = 'Millennium Falcon';

// Contoh snake case.
$ship_name = 'Millennium Falcon';
```

*Framework* atau kerangka kerja PHP yang populer seperti [Symfony](https://symfony.com/) dan [Laravel](https://laravel.com/), menerapkan gaya `camelCase` di dalam *code base*-nya. Sementara *platform* blog [WordPress](https://wordpress.org/) menggunakan gaya `snake_case`.

Penulis sendiri, di luar WordPress, selalu menerapkan gaya penulisan `camelCase`—meniru panduan [PSR-1](https://www.php-fig.org/psr/psr-1/) dalam aturan penulisan nama *method*.

#### ️⚠️ Gunakan nama variable yang deskriptif

Sebagai *programmer*, waktu yang kita habiskan untuk membaca kode jauh lebih besar daripada menuliskan kode itu sendiri. Oleh karenanya gunakan nama *variable* yang singkat namun tetap deskriptif dan mudah dipahami. Nama *variable* yang panjang namun mudah dipahami kegunaannya, justru jauh lebih baik daripada nama *variable* yang singkat tapi membingungkan.

![Gunakan nama variable yang deskriptif](terrible-variable-names-meme.jpg)

Perhatikan kode berikut:

```php
$price = 1000;
$x = 4; // Quantity.
$disc = 50; // Discount percentage.

$total = $price * $x;
// Total with discount.
$total = $total - ($total * ($disc / 100));
```

Tanpa komentar, akan sulit bagi kita memahami konteks kode di atas. Apa itu `$x`? Apa itu `$disc`? Kita bisa perbaiki tingkat *readability* dari kode di atas hanya dengan memberikan nama *variable* yang deskriptif.

```php
$pricePerItem = 1000;
$quantity = 4;
$discountPercentage = 50;

$subTotal = $pricePerItem * $quantity;
$total = $subTotal - ($subTotal * ($discountPercentage / 100));
```

Dengan pemberian nama yang deskriptif konteks kode di atas menjadi jelas: menghitung total pembayaran beserta diskon yang diterapkan. Kita bahkan tidak perlu menambahkan komentar untuk menjelaskan konteks kode di atas. Ingat, komentar bisa jadi indikasi jika kode yang kita tulis rendah tingkat *readability*-nya.

### Mencetak Nilai Variable

Contoh kode-kode *variable* di atas, tidak akan mencetak apa pun bila dijalankan. Untuk mencetak nilai *variable*, kita bisa gunakan `echo` tanpa kutip tunggal:

```php
$name = 'Luke Skywalker';

echo $name;
```

#### Kutip Tunggal vs Kutip Ganda

Kutip tunggal akan mencetak *string* apa adanya. Sementara kutip ganda mampu mencetak nilai *variable* yang diapitnya.

```php
$name = 'Luke';

echo '$name, I am your father'; // Mencetak: $name, I am your father

echo "$name, I am your father"; // Mencetak: Luke, I am your father
```

Dengan kutip ganda, kita juga bisa mengapit *variable* dengan tanda kurung kurawal: `{` dan `}`. Dengan begitu kita bisa memisahkan *variable* dengan karakter biasa:

```php
$jediName = 'Luke';
$lightsaberColor = 'blue';

// Mencetak: Luke's lightsaber is blue
echo "{$jediName}'s lightsaber is {$lightsaberColor}";
```

Selain itu, dengan kutip ganda kita bisa mencetak [*escaped characters*](https://www.php.net/manual/en/language.types.string.php#language.types.string.syntax.double) dengan mendahuluinya dengan garis miring (`\`):

```php
$ship = 'Millennium Falcon';
$rentPrice = 15000;

// \n => menyisipkan baris baru
// \$ => mencetak tanda dolar
echo "Ship: $ship\nRent Price: \$$rentPrice";
```

Apabila dijalankan lewat *Command Line* kita akan mendapatkan keluaran seperti berikut:

```shell
Ship: Millennium Falcon
Rent Price: $15000
```

> 💡 Apabila dijalankan lewat web *server*, baris baru (`\n`) yang disisipkan tidak akan tampak pada *browser*. Ini terjadi karena *browser* memperlakukan respon dari web server sebagai dokumen HTML—di mana baris baru harus direpresentasikan dengan tag `<br>`.

### Variable Scope

*Variable scope* berarti cakupan dari sebuah *variable*. *Scope* dari suatu *variable* akan bergantung pada lokasi di mana ia dideklarasikan. *Scope* juga memengaruhi di bagian mana saja *variable* tersebut bisa diakses. Dalam PHP sendiri *variable scope* bisa dikelompokkan ke dalam dua kategori: *local scope* dan *global scope*.

#### Local Scope

*Variable* yang dideklarasikan di dalam sebuah fungsi atau metode akan bersifat *local*. *Variable* tersebut tidak akan bisa diakses dari luar fungsi atau metode di mana ia dideklarasikan.

```php
function printCatImage()
{
    // $catImageUrl berada dalam local scope
    // sehingga hanya bisa diakses dalam fungsi printCatImage() saja.
    $catImageUrl = 'http://thecatapi.com/api/images/get?format=src&type=gif';

    echo "<img src='$catImageUrl'>";
}

// Mengakses $catImageUrl di luar fungsi printCatImage() akan membuahkan pesan:
// Warning: Undefined variable $catImageUrl
echo $catImageUrl;
```

#### Global Scope

Sementara variable yang dideklarasikan di luar sebuah fungsi atau metode, tergolong dalam *global scope*. Secara *default*, ia pun hanya bisa diakses dari luar sebuah fungsi atau metode.

```php
// $catEmojis berada di global scope
// Secara default hanya bisa diakses dari luar fungsi atau metode.
$catEmojis = '😸😹😻😽';

function printCatEmojis()
{
    // Warning: Undefined variable $catEmojis
    // Karena $catEmojis hanya tersedia di global scope, tapi tidak dalam
    // local scope dari printCatEmojis().
    echo $catEmojis;
}

// Memanggil fungsi printCatEmojis() yang akan menghasilkan warning.
printCatEmojis();
```

Kita bisa mengakses *variable global* dari dalam *local* scope dengan menggunakan *keyword* `global`:

```php
$catEmojis = '😸😹😻😽';

function printCatEmojis()
{
    // Gunakan keyword global untuk mengakses variable global dari dalam local scope.
    global $catEmojis;

    echo $catEmojis;
}

// Akan mencetak emoji kucing: 😸😹😻😽
printCatEmojis();
```

Cara lainnya untuk mengakses *variable* *global* dari dalam *local* scope adalah dengan menggunakan *predefined variable* `$GLOBALS`:

```php
$catEmojis = '😸😹😻😽';

function printCatEmojis()
{
    // Menggunakan predefined variable $GLOBALS.
    echo $GLOBALS['catEmojis'];
}

// Akan mencetak emoji kucing: 😸😹😻😽
printCatEmojis();
```

![Jangan mengandalkan global variable](global-variables-meme.jpg)

> ⚠️ **Jangan mengandalkan global variable**
>
> Menggunakan *global variable* di dalam sebuah fungsi atau metode merupakan praktik yang buruk. Kode di dalam fungsi tersebut menjadi bergantung pada kondisi di luar cakupannya. Bayangkan jika ada fungsi lain yang mengubah nilai dari `$catEmojis` di atas, hasil keluaran dari fungsi `printCatEmojis()` menjadi tidak *reliable*. *Programmer* juga dipaksa untuk memahami konteks aplikasi secara keseluruhan saat ingin memodifikasi `printCatEmojis()`.

### Superglobals

*Superglobals* adalah sejumlah *variable* standar bawaan PHP yang dapat diakses di dalam semua *scope*.

* [`$GLOBALS`](https://www.php.net/manual/en/reserved.variables.globals.php): berisi *variable* yang dideklarasikan dalam *global scope*.
* [`$_SERVER`](https://www.php.net/manual/en/reserved.variables.server.php): berisi informasi mengenai *server* dan *environment* di mana *file* PHP tersebut dieksekusi.
* [`$_GET`](https://www.php.net/manual/en/reserved.variables.get.php): berisi parameter URL.
* [`$_POST`](https://www.php.net/manual/en/reserved.variables.post.php): berisi parameter yang dikirim dengan metode HTTP POST.
* [`$_FILES`](https://www.php.net/manual/en/reserved.variables.files.php): berisi *file-file* yang diunggah dengan metode HTTP POST.
* [`$_REQUEST`](https://www.php.net/manual/en/reserved.variables.request.php): berisi data-data dari HTTP *request*, gabungan data dari `$_GET`, `$_POST` dan `$_COOKIE`.
* [`$_SESSION`](https://www.php.net/manual/en/reserved.variables.session.php): berisi semua *variable session*.
* [`$_ENV`](https://www.php.net/manual/en/reserved.variables.environment.php): berisi *environment variable*.
* [`$_COOKIE`](https://www.php.net/manual/en/reserved.variables.cookies.php): berisi *variable-variable* untuk HTTP *cookies*.

Untuk saat ini kita tidak perlu memusingkan sejumlah *superglobals* di atas.

### Latihan Variable

Sebagai latihan, buatlah *file* baru dengan nama `04_variables.php`. Coba ketikkan dan pahami kode berikut:

```php
<?php

function printR2D2()
{
    $name = 'R2-D2';
    global $R2_D2_Price;

    echo "🤖 $name voice: {$GLOBALS['R2_D2_Voice']} price: \$$R2_D2_Price<br>";
}

$R2_D2_Voice = 'Grrr Grrr Grrr...';
$R2_D2_Price = 100;
printR2D2(); // 🤖 R2-D2 voice: Grrr Grrr Grrr... price: $100

$R2_D2_Voice = 'Beep boop baap...';
$R2_D2_Price = 2500.75;
printR2D2(); // 🤖 R2-D2 voice: Beep boop baap... price: $2500.75
```

Perhatikan karakter apa saja yang valid untuk sebuah nama *variable* di dalam PHP. Cermati juga bagaimana dua cakupan *variable* dalam PHP bekerja.

### Rangkuman Variable

Dari subbab ini kita bisa simpulkan beberapa hal:

1. *Variable* digunakan untuk menyimpan sebuah informasi atau data.
2. Nama dari sebuah *variable* hanya boleh terdiri dari huruf, angka dan *underscore*. Pun begitu nama *variable* tidak boleh didahului dengan angka.
3. Berikanlah nama *variable* yang deskriptif. Lebih baik nama *variable* yang panjang tapi mudah dipahami tujuannya daripada nama *variable* yang pendek namun sulit dipahami fungsinya.
4. Dalam PHP ada dua jenis cakupan *variable*: *local scope* dan *global scope*. *Variable* yang dideklarasikan di dalam sebuah fungsi atau metode memiliki *local scope*. Sebaliknya *variable* di luar fungsi atau metode tergolong ke dalam *global scope*.
5. Untuk mengakses *variable global* di dalam sebuah fungsi atau metode, kita bisa menggunakan *keyword* `global` atau dengan memanfaatkan *variable* `$GLOBALS`.
6. Mengandalkan *variable global* di dalam sebuah fungsi atau metode dianggap sebagai praktik yang buruk. Praktik ini membuat kode di dalamnya bergantung pada kondisi di luar cakupannya.

## Konstanta dalam PHP

Bahasa PHP juga menyediakan *constant* atau konstanta. Berbeda dengan *variable*, nilai dari konstanta tidak bisa diubah. Dalam PHP, konstanta dideklarasikan dengan menggunakan perintah `define`. Aturan penamaannya pun sama seperti *variable*:

* Nama konstanta bisa terdiri dari: huruf, angka, atau *underscore*.
* Nama konstanta boleh diawali dengan huruf atau *underscore*, tapi tidak boleh didahului oleh angka.

```php
define('MESSAGE', 'Help me, Obi-Wan Kenobi.');
echo MESSAGE;

define('r2_d2_weight', 100);
echo r2_d2_weight;

define('_POOP', '💩');
echo _POOP;
```

Selain menggunakan `define`, kita juga bisa mendeklarasikan konstanta dengan *keyword*: `const`.

```php
const MESSAGE = 'Help me, Obi-Wan Kenobi.';

echo MESSAGE;
```

> 💡 **const vs define**
>
> *Keyword* `const` hanya bisa digunakan di tingkat teratas sebuah *file*: tidak di dalam fungsi, perulangan, ataupun `if`. Fungsi `define` bisa dipanggil di mana saja. Untuk konstanta biasa, `const` lebih ringkas dan lebih umum digunakan.

> 🎨 **Gunakan huruf besar dan snake-case untuk konstanta**
>
> Meski diperbolehkan untuk menggunakan huruf kecil, banyak *developer* PHP yang sepakat untuk selalu menggunakan huruf besar dengan gaya *snake case* untuk penamaan konstanta (contoh: `DATABASE_NAME`). Ini sejalan dengan aturan [PSR-1](https://www.php-fig.org/psr/psr-1/#41-constants) tentang penulisan nama konstanta di dalam sebuah kelas.

### Cakupan Konstanta

Konstanta memiliki cakupan seperti [*Superglobals*](#superglobals), ia dapat diakses dari *global* dan *local scope*.

```php
define('CAT_EMOJIS', '😸😹😻😽');

function printCatEmojis()
{
    echo CAT_EMOJIS;
}

printCatEmojis();
```

### Tipe Data untuk Konstanta

Nilai dari konstanta bisa bertipe [skalar](/posts/tipe-data-php/#tipe-data-skalar) (`boolean`, `integer`, `float`, dan `string`), [*array*](/posts/tipe-data-php/#array), atau [`NULL`](/posts/tipe-data-php/#null). Sejak PHP 8.1, nilainya juga bisa berupa objek. Ini berlaku untuk perintah `define`:

```php
define('IS_AWESOME', true);
define('MAXIMUM_POWER', 100);
define('PI', 3.14);
define('DATABASE_NAME', 'death_star');
define('JEDI', ['Yoda', 'Windu', 'Kenobi']);
```

Begitu pula untuk *keyword* `const`:

```php
const IS_AWESOME = true;
const MAXIMUM_POWER = 100;
const PI = 3.14;
const DATABASE_NAME = 'death_star';
const JEDI = ['Yoda', 'Windu', 'Kenobi'];
```

### Case-Sensitivity pada Konstanta

Nama konstanta bersifat *case-sensitive*. `PI` dan `pi` pada contoh kode berikut merupakan dua konstanta yang berbeda:

```php
define('PI', 3.14);
define('pi', 3.14159);

echo PI; // 3.14
echo pi; // 3.14159
```

Jika kita mencoba mengakses konstanta yang tidak tersedia, eksekusi program akan terhenti karena *error*:

```php
const PI = 3.14;

echo PI; // 3.14
echo pi; // Fatal error: Uncaught Error: Undefined constant "pi"
```

> ⚠️ **Konstanta case-insensitive sudah dihapus**
>
> Pada PHP versi 7 ke bawah, konstanta bisa dibuat *case-insensitive* dengan memberikan nilai `true` sebagai argumen ketiga dari `define`. Fitur ini dihapus sejak PHP 8.0. Jika kamu menemukan `define('PI', 3.14, true)` pada kode lama, PHP akan mengabaikan argumen ketiganya dan menampilkan pesan *warning*.

### Predefined & Magic Constants

PHP dan beragam ekstensinya menyediakan sejumlah konstanta yang bisa kita gunakan. Berikut beberapa contoh konstanta yang disediakan oleh *core* PHP:

| Constant      | Deskripsi                                      |
| ------------- |----------------------------------------------- |
| `PHP_VERSION` | Versi PHP yang digunakan                       |
| `PHP_OS_FAMILY` | Keluarga sistem operasi, contohnya `Windows`, `Darwin` (macOS), atau `Linux` |
| `PHP_SAPI`    | *Server* API yang digunakan                    |
| `PHP_INT_MAX` | Nilai maksimum dari *integer*                  |
| `E_ERROR`     | Untuk *fatal run-time error*                   |
| `E_WARNING`   | Untuk *run-time warning*                       |
| `E_PARSE`     | Untuk *compile-time parse error*               |
| `E_ALL`       | Untuk mengaktifkan semua *error* dan *warning* |
| `true`        | Cek subbab [`boolean`](/posts/tipe-data-php/#boolean)               |
| `false`       | Cek subbab [`boolean`](/posts/tipe-data-php/#boolean)               |
| `null`        | Cek subbab [`null`](/posts/tipe-data-php/#null)                     |

Cek daftar konstanta yang disediakan oleh *core* PHP di dokumentasi: [Core Predefined Constants](https://www.php.net/manual/en/reserved.constants.php#reserved.constants.core).

> 💡 Dalam PHP, nilai `true`, `false`, dan `null` merupakan konstanta dan penulisannya *case-insensitive* (`true` dan `TRUE` adalah konstanta yang sama).

PHP juga memiliki beberapa *magic constant*—konstanta yang nilainya berganti tergantung di mana ia digunakan.

| Constant       | Deskripsi                                        |
| -------------- |------------------------------------------------- |
| `__DIR__`      | Lokasi direktori dari *file* di mana konstanta ini ditulis |
| `__FILE__`     | Lokasi dari *file* di mana konstanta ini ditulis |
| `__FUNCTION__` | Nama fungsi di mana konstanta ini ditulis        |
| `__CLASS__`    | Nama kelas di mana konstanta ini ditulis         |

Cek daftar *magic constant* lainnya di dokumentasi PHP: [Magic Constants](https://www.php.net/manual/en/language.constants.predefined.php).

### Latihan Konstanta

Sebagai latihan buat *file* baru dengan nama `05_constants.php`. Ketikkan kode berikut dan perhatikan bagaimana kita bisa mendeklarasikan konstanta dalam PHP:

```php
<?php

define('IS_ACTIVE', true);
define('MAXIMUM_FAILED_ATTEMPTS', 3);
define('PI', 3.14159);
define('GOOGLE_URL', 'https://google.com');
define('COLORS', ['red', 'green', 'blue']);

const FAILED_STATUS = false;
const MINIMUM_BALANCE = -10;
const MINIMUM_PURCHASE = 25.5;
const DUCKDUCKGO_URL = 'https://duckduckgo.com';
const EVEN_NUMBERS = [2, 4, 6, 8];

echo PHP_VERSION; // 8.5.14
echo __FILE__; // /path/to/05_constants.php
```

### Rangkuman Konstanta

Berikut beberapa poin yang bisa kita simpulkan dari subbab ini:

* Berbeda dengan *variable*, nilai dari konstanta tidak bisa diubah.
* Dalam PHP konstanta bisa dideklarasikan dengan perintah `define` atau *keyword* `const`.
* Nama konstanta dapat terdiri dari huruf, angka, atau *underscore*. Pun begitu nama konstanta tidak boleh diawali dengan angka.
* Dianjurkan untuk menggunakan huruf besar dengan gaya *snake case* untuk penulisan konstanta.
* Konstanta memiliki cakupan seperti [*superglobals*](#superglobals), ia bisa diakses dari *global scope* ataupun *local scope*.
* Nama konstanta bersifat *case-sensitive*.
* `true`, `false`, dan `null` merupakan salah satu konstanta yang disediakan *core* PHP.
