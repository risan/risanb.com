---
languageCode: id
title: "Include dan Require dalam PHP"
date: 2018-04-27T10:10:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar menyertakan kode dari file PHP lain dengan include, include_once, require, dan require_once, serta perbedaan di antara keempatnya."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Semakin besar sebuah program, semakin perlu kodenya dipisah ke dalam beberapa *file*. PHP menyediakan empat *keyword* untuk menyertakan kode dari *file* lain.

*Ini adalah bagian 10 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

Kita dimungkinkan untuk menyertakan kode PHP dari *file* lain dengan menggunakan *keyword* [`include`](https://www.php.net/manual/en/function.include.php). Misal kita memiliki *file* PHP bernama `math.php` berisi *variable*, konstanta dan fungsi seperti di bawah ini:

```php
// math.php
$mathQuote = 'Pure mathematics is, in its way, the poetry of logical ideas.';

const PI = 3.14;

function add(float $number1, float $number2): float
{
    return $number1 + $number2;
}

function subtract(float $number1, float $number2): float
{
    return $number1 - $number2;
}
```

Kemudian kita memiliki *file* lainnya yang bernama `calculation.php`. *File* ini berada pada direktori yang sama dengan *file* `math.php`. Dengan *keyword* `include`, kita dapat menyertakan kode `math.php` ke dalam *file* `calculation.php`. Sehingga *variable*, konstanta, hingga fungsi pada `math.php` bisa kita akses dari `calculation.php`.

```php
// calculation.php
include 'math.php';

var_dump($mathQuote); // Pure mathematics is, in its way, the poetry of logical ideas.

var_dump(PI); // 3.14

var_dump(add(10, 5)); // 15

var_dump(subtract(15.0, 7.5)); // 7.5
```

Misal *file* `math.php` berada pada direktori induk dari `calculation.php`, kita bisa menggunakan *relative path* untuk merujuk pada *file* `math.php`:

```php
// calculation.php
include '../math.php';
```

> 👍🏻 **Gunakan `__DIR__`**
>
> *Relative path* seperti `../math.php` dihitung dari direktori kerja, yang bisa berubah tergantung dari mana program dijalankan. Lebih aman untuk menuliskan `include __DIR__ . '/../math.php';`. Konstanta [`__DIR__`](/posts/variable-dan-konstanta-php/#predefined--magic-constants) selalu berisi lokasi direktori dari *file* yang bersangkutan.

Perlu diingat bahwa *variable*, konstanta, atau fungsi yang ada pada `math.php` baru bisa diakses setelah *statement* `include`:

```php
// calculation.php

// Tidak bisa mengakses sebelum statement "include".
// $mathQuote => Warning: Undefined variable $mathQuote
// PI         => Uncaught Error: Undefined constant "PI"
// add(10, 5) => Uncaught Error: Call to undefined function add()

include 'math.php';

// Baru bisa diakses setelah statement "include".
var_dump(PI); // 3.14
```

Dengan menggunakan `include`, apabila *file* yang ingin disertakan tidak ditemukan, PHP akan menghasilkan *warning* (`E_WARNING`). Baris-baris kode setelahnya pun akan tetap dieksekusi.

```php
// Warning: include(unknown.php): Failed to open stream: No such file or directory
// Warning: include(): Failed opening 'unknown.php' for inclusion...
include 'unknown.php';

// Akan tetap dieksekusi meski unknown.php tidak ditemukan.
echo 'This line will be executed.';
```

## Menggunakan include_once

Selain `include`, ada juga *keyword* [`include_once`](https://www.php.net/manual/en/function.include-once.php). Bedanya, `include_once` akan memastikan bahwa tidak ada *file* yang sama diikutkan lebih dari satu kali.

Misal kita tidak sengaja menyertakan file `math.php` sebanyak dua kali.

```php
// calculation.php
include 'math.php';
include 'math.php'; // Fatal error: Cannot redeclare function add()

var_dump(PI);
```

Dengan *keyword* `include` seperti di atas, kita akan mendapatkan pesan kesalahan karena fungsi `add` dideklarasikan dua kali. Lain halnya dengan `include_once` yang akan memastikan bahwa tidak ada *file* yang disertakan lebih dari satu kali. Meski `math.php` disertakan dua kali, kita tidak akan mendapatkan pesan kesalahan.

```php
// calculation.php
include_once 'math.php';
include_once 'math.php';

var_dump(PI); // 3.14
```

Seperti dalam `include`, apabila *file* yang ingin disertakan tidak ditemukan, `include_once` hanya akan menghasilkan *warning* (`E_WARNING`) dan eksekusi kode tetap dilanjutkan.

```php
// Warning: include_once(unknown.php): Failed to open stream: No such file or directory
// Warning: include_once(): Failed opening 'unknown.php' for inclusion...
include_once 'unknown.php';

// Akan tetap dieksekusi meski unknown.php tidak ditemukan.
echo 'This line will be executed.';
```

## Menggunakan require

Ada juga *keyword* [`require`](https://www.php.net/manual/en/function.require.php). Fungsinya hampir sama dengan `include`. Namun apabila *file* yang ingin disertakan tidak ditemukan, `require` akan menghasilkan *fatal error* sehingga kode akan berhenti dieksekusi.

```php
// Fatal error: Uncaught Error: Failed opening required 'unknown.php'...
require 'unknown.php';

// Baris ini tidak akan dieksekusi.
echo "This line won't be executed.";
```

## Menggunakan require_once

*Keyword* [`require_once`](https://www.php.net/manual/en/function.require-once.php) memiliki fungsi yang hampir sama dengan `include_once`. `require_once` akan memastikan bahwa tidak ada *file* yang sama disertakan lebih dari satu kali.

Jika menggunakan `require`, kita akan mendapatkan pesan kesalahan karena menyertakan *file* `math.php` dua kali:

```php
// calculation.php
require 'math.php';
require 'math.php'; // Fatal error: Cannot redeclare function add()

var_dump(PI);
```

Namun dengan `require_once`, kode akan tetap berjalan dengan normal meski kita mencoba untuk menyertakan `math.php` dua kali:

```php
// calculation.php
require_once 'math.php';
require_once 'math.php';

var_dump(PI); // 3.14
```

Seperti `require`, `require_once` juga akan menghasilkan *fatal error* apabila *file* yang ingin disertakan tidak ditemukan.

```php
// Fatal error: Uncaught Error: Failed opening required 'unknown.php'...
require_once 'unknown.php';

// Baris ini tidak akan dieksekusi.
echo "This line won't be executed.";
```

> 💡 **Mana yang sebaiknya digunakan?**
>
> Gunakan `require_once` untuk *file* berisi fungsi atau konstanta yang memang dibutuhkan oleh program. Jika *file*-nya tidak ada, lebih baik program langsung berhenti. Pada proyek yang lebih besar, tugas ini umumnya diserahkan pada fitur *autoload* dari [Composer](https://getcomposer.org/).

## Rangkuman Menyertakan Kode dari File Lain

Dari subbab ini kita bisa simpulkan beberapa poin berikut:

* Untuk menyertakan kode PHP dari *file* lain, kita bisa menggunakan *keyword*: `include`, `include_once`, `require`, atau `require_once`.
* `include_once` dan `require_once` akan memastikan bahwa *file* yang sama tidak disertakan lebih dari satu kali.
* `include` dan `include_once` akan menghasilkan *warning* (`E_WARNING`) apabila *file* yang disertakan tidak ditemukan. Eksekusi kode pun akan dilanjutkan meski *file* yang ingin disertakan tidak ditemukan.
* `require` dan `require_once` akan menghasilkan *fatal error* apabila *file* yang disertakan tidak ditemukan. Eksekusi kode pun akan dihentikan.
