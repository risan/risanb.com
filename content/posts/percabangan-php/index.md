---
languageCode: id
title: "Percabangan PHP: If, Switch, dan Match"
date: 2018-04-27T10:05:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar menentukan alur program PHP dengan if, elseif, else, switch, dan match. Kapan masing-masing sebaiknya digunakan?"
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Percabangan digunakan untuk menentukan kode mana yang akan dieksekusi berdasarkan suatu kondisi. PHP menyediakan tiga cara untuk melakukannya: `if`, `switch`, dan `match`.

*Ini adalah bagian 5 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Percabangan dengan If Elseif dan Else

![AI Inside](ai-inside.jpg)

### Keyword If

*Keyword* `if` digunakan untuk mengatur alur eksekusi program, di mana suatu blok kode (`body`) hanya akan dieksekusi bila syarat yang ditentukan dipenuhi (`condition`).

```text
if (condition)
    body
```

Misal kita ingin mencetak sebuah pesan jika nama pengguna adalah `yoda`:

```php
$name = 'yoda';

if ($name === 'yoda')
    echo 'Do or do not there is no try.';
```

Pesan `Do or do not...` hanya akan tercetak jika nilai `$name` sama dengan `yoda`. Coba ubah nilai `$name` dengan `jar jar binks`, pesan `Do or do not...` tidak akan tercetak.

Ingat bahwa PHP tidak memedulikan spasi. Jadi blok kode `body` yang hanya terdiri dari satu *statement* saja, bisa ditempatkan dalam baris yang sama:

```php
$name = 'yoda';

if ($name === 'yoda') echo 'Do or do not there is no try.';
```

Namun apabila blok kode `body` lebih dari satu *statement*, kita harus menggunakan kurung kurawal `{...}` seperti berikut:

```php
$name = 'yoda';

if ($name === 'yoda') {
    echo "Do or do not there is no try.\n";
    echo 'Hmmmmm';
}
```

Perhatikan bagaimana kode di antara kurung kurawal menjorok ke dalam. Indentasi seperti ini tidak diperlukan, tapi sangat dianjurkan karena mempermudah kita untuk membedakan bagian yang termasuk ke dalam blok `if`.

> 🎨 **Gunakan 4 spasi untuk indentasi**
>
> Indentasi sangatlah penting. Dengannya kita dapat dengan mudah membedakan blok kode yang satu dengan yang lainnya. Panduan penulisan kode [PER Coding Style](https://www.php-fig.org/per/coding-style/) menganjurkan kita untuk meninggalkan tab dan menggunakan 4 spasi sebagai indentasi. Hal ini umumnya dapat dengan mudah diatur pada *text editor*.

Kita juga bisa menyisipkan blok `if` di dalam blok `if` lainnya:

```php
$name = 'yoda';
$age = 900;

if ($name === 'yoda') {
    echo "Do or do not there is no try.\n";

    if ($age >= 900) {
        echo 'When 900 years old, you reach. Look as good, you will not.';
    }
}
```

Pesan `When 900 years old...` hanya akan tercetak bila `$name` adalah `yoda` dan `$age` lebih dari atau sama dengan `900`. Coba ubah nilai `$age` menjadi `899` atau `901`. Perhatikan juga *body* untuk blok `if` yang kedua menjorok sebesar 8 spasi.

> 🎨 **Selalu gunakan kurung kurawal meski hanya 1 statement**
>
> Mengikuti panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/), kita harus selalu menggunakan kurung kurawal dan indentasi meski *body* dari blok `if` hanya terdiri dari satu *statement*.

### Yoda Condition

Yoda adalah karakter dalam Star Wars yang memiliki gaya bicara yang tidak biasa. Di mana frasa-frasa dalam kalimatnya sering ditukar posisinya.

![Do or do not, there is no try](yoda.gif)

*Yoda condition*—atau dikenal juga dengan *Yoda notation*—merupakan istilah dalam pemrograman di mana dua bagian dari sebuah ekspresi kondisi ditukar. Nilai yang konstan ditempatkan di sebelah kiri operator dan nilai atau *variable* yang diperiksa ditempatkan di bagian kanan operator.

Menggunakan contoh sebelumnya, string `yoda` bersifat konstan sementara nilai dari *variable* `$name` dapat berubah:

```php
$name = 'yoda';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
}
```

Gaya penulisan seperti ini untuk menghindari kesalahan yang bisa fatal akibatnya karena *programmer* lupa untuk menggunakan [operator perbandingan](/posts/operator-php/#operator-perbandingan) (`==` atau `===`) dan justru menggunakan [operator *assignment*](/posts/operator-php/#operator-assignment) (`=`).

```php
$balance = 1000000;

if ($balance = 0) {
    echo 'There is no money in your account. 😫';

    // Codes for closing user's account...
}
```

Bayangkan apabila rekening pengguna yang awalnya `1000000` kini menjadi `0` karena salah menggunakan operator. Dengan penulisan gaya Yoda, kita terhindar dari ketidaksengajaan memasukkan nilai ke sebuah *variable* saat lupa menggunakan operator perbandingan.

```php
$balance = 1000000;

if (0 = $balance) {
    echo 'There is no money in your account. 😫';

    // Codes for closing user's account...
}
```

Kode di atas tidak akan dijalankan sama sekali. Kita langsung mendapatkan pesan *syntax error* sehingga `$balance` dari pengguna tetap aman di `1000000`:

```text
Parse error: syntax error, unexpected token "="
```

> 🎨 **Gaya Yoda di framework Symfony**
>
> Salah satu *framework* PHP yang mengadopsi Yoda *condition* adalah Symfony. Yoda *condition* hanya diterapkan untuk operator: `==`, `===`, `!=` dan `!==`. Operator perbandingan lainnya seperti `>`, `>=`, `<`, dan `<=` tetap menggunakan notasi biasa.

### Keyword Else

Kita bisa menggunakan *keyword* `else` jika ada blok kode yang ingin dieksekusi saat kondisi pada blok `if` tidak terpenuhi.

```php
$name = 'jar jar binks';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
} else {
    echo 'You are not Yoda.';
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran: `You are not Yoda.`. Ini terjadi karena nilai `$name` bukanlah `yoda`.

### Keyword Elseif

Kita bisa menggunakan *keyword* `elseif` atau `else if` bila ingin mengecek alternatif kondisi lainnya saat kondisi pada blok `if` tidak terpenuhi. Misal kita juga ingin menampilkan pesan khusus saat `$name` adalah `darth vader`:

```php
$name = 'darth vader';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
} elseif ('darth vader' === $name) {
    echo 'I am your Father.';
}
```

Apabila dijalankan, kode di atas akan mencetak `I am your Father.`.

Kita bisa juga menambahkan *keyword* `else` untuk menangani kemungkinan nilai `$name` yang bukan `yoda` dan bukan pula `darth vader`:

```php
$name = 'jar jar binks';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
} elseif ('darth vader' === $name) {
    echo 'I am your Father.';
} else {
    echo 'Who are you?';
}
```

*Keyword* `if` harus menjadi yang pertama, diikuti oleh `elseif` dan diakhiri dengan `else`. Kita bisa juga menggunakan *keyword* `elseif` lebih dari satu kali:

```php
$name = 'leia';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
} elseif ('darth vader' === $name) {
    echo 'I am your Father.';
} elseif ('leia' === $name) {
    echo "Help me Obi-Wan Kenobi, you're my only hope.";
} else {
    echo 'Who are you?';
}
```

> 🎨 **Gunakan `elseif` dan jangan gunakan `else if`**
>
> *Keyword* `elseif` dan `else if` memiliki fungsi yang serupa. Namun bila merujuk pada panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/), dianjurkan untuk selalu menggunakan `elseif` ketimbang padanannya `else if`.

### Gaya Lain Penulisan If Elseif dan Else

Selain menggunakan kurung kurawal seperti pada contoh di atas. Blok `if`, `elseif`, dan `else` juga bisa dituliskan dengan titik dua (`:`):

```php
$name = 'jar jar binks';

if ('yoda' === $name):
    echo 'Do or do not there is no try.';
elseif ('darth vader' === $name):
    echo 'I am your Father.';
else:
    echo 'Who are you?';
endif;
```

Perhatikan juga bahwa penulisan blok `if` dengan gaya seperti ini, harus diakhiri dengan *keyword* `endif`. Untuk kode PHP biasa, gunakanlah kurung kurawal. Gaya penulisan seperti ini umumnya hanya ditemukan dalam templat yang bercampur dengan HTML, misalnya templat WordPress.

### Type Juggling diterapkan Pada Kondisi

Perlu diingat juga bahwa [*type juggling*](/posts/tipe-data-php/#type-juggling) diterapkan pada pemeriksaan kondisi. Ekspresi pada kondisi `if` ataupun `elseif` akan diubah ke dalam tipe data `boolean`.

```php
// Condition is TRUE ✅
if (-1) {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}

// Condition is FALSE ❌
if ('0') {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}

// Condition is FALSE ❌
if (0.0) {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}

// Condition is TRUE ✅
if ('0.0') {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}

// Condition is FALSE ❌
if ('') {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}

// Condition is TRUE ✅
if ('   ') {
    echo 'Condition is TRUE ✅';
} else {
    echo 'Condition is FALSE ❌';
}
```

### Latihan Percabangan dengan If Else dan Elseif

Untuk latihan, buat kembali contoh pada [subbab `elseif`](#keyword-elseif) dengan tambahan satu `elseif` lainnya:

```php
<?php

$name = 'han solo';

if ('yoda' === $name) {
    echo 'Do or do not there is no try.';
} elseif ('darth vader' === $name) {
    echo 'I am your Father.';
} elseif ('leia' === $name) {
    echo "Help me Obi-Wan Kenobi, you're my only hope.";
} elseif ('han solo' === $name) {
    echo 'I have a bad feeling about this.';
} else {
    echo 'Who are you?';
}
```

Simpan dengan nama `09_if_elseif_else.php`. Jalankan *file* PHP di atas dan coba ganti nilai dari *variable* `$name`.

### Rangkuman If Elseif dan Else

Dari subbab ini kita bisa simpulkan beberapa poin berikut:

* Kode pada blok `if` akan dieksekusi jika kondisinya terpenuhi (bernilai `true`).
* Kode pada blok `elseif` akan dieksekusi jika kondisinya terpenuhi sementara kondisi pada blok `if` serta blok-blok `elseif` sebelumnya tidak terpenuhi.
* Kode pada blok `else` akan dieksekusi bila kondisi pada blok `if` serta blok-blok `elseif` sebelumnya tidak terpenuhi.
* Selalu gunakan kurung kurawal meski `body` dari blok `if` hanya terdiri dari satu *statement*.
* Meski tidak diharuskan, indentasi pada bagian `body` sangat dianjurkan agar kode mudah dibaca.
* Yoda *condition* diterapkan pada ekspresi kondisi; di mana nilai yang konstan diletakkan pada sisi kiri operator dan nilai *variable* yang bisa berubah-ubah pada sisi kanan operator. Ini untuk menghindari akibat fatal dari kesalahan penulisan operator perbandingan (`==` dan `===`) dengan operator *assignment* (`=`).
* *Type juggling* diterapkan juga pada kondisi `if` dan `elseif`.

## Percabangan dengan Switch

Fungsi dari *keyword* `switch` hampir sama dengan `if`. `switch` bisa kita gunakan apabila sebuah ekspresi (`expression`) memiliki beberapa kemungkinan `output`:

```text
switch (expression) {
    case output_1:
        // Kode yang dieksekusi jika expression == output_1
        break;
    case output_2:
        // Kode yang dieksekusi jika expression == output_2
        break;
    default:
        // Kode yang dieksekusi jika tidak ada output yang cocok
}
```

Berikut contoh implementasinya:

```php
$name = 'darth vader';

switch ($name) {
    case 'yoda':
        echo 'Do or do not there is no try.';
        break;
    case 'darth vader':
        echo 'I am your Father.';
        break;
    case 'leia':
        echo "Help me Obi-Wan Kenobi, you're my only hope.";
        break;
}
```

Kode di atas akan mencetak keluaran `I am your Father.`. Coba ganti nilai *variable* `$name` dengan `yoda` atau `leia`, keluaran apa yang tercetak?

> ⚠️ **Akhiri case dengan titik dua**
>
> PHP juga mengizinkan `case` diakhiri dengan titik koma: `case 'yoda';`. Namun sejak PHP 8.5 cara penulisan ini sudah *deprecated*. Selalu gunakan titik dua (`:`).

### Keyword Break dalam Switch

Blok `switch` dijalankan dari atas ke bawah. Bila ada nilai `case` yang cocok, PHP akan mulai mengeksekusi kode setelahnya. *Keyword* `break` ini berguna untuk memberitahu PHP kapan harus berhenti mengeksekusi kode dalam blok tersebut.

Untuk memahaminya coba jalankan kode berikut:

```php
$name = 'darth vader';

switch ($name) {
    case 'yoda':
        echo "Do or do not there is no try.\n";
    case 'darth vader':
        echo "I am your Father.\n";
    case 'leia':
        echo "Help me Obi-Wan Kenobi, you're my only hope.";
}
```

Tanpa menggunakan `break`, kita akan mendapatkan keluaran seperti berikut:

```text
I am your Father.
Help me Obi-Wan Kenobi, you're my only hope.
```

Tanpa `break`, kode dalam blok untuk `leia` ikut tereksekusi juga. Apabila kita ganti nilai `$name` dengan `yoda`, kita akan mendapatkan keluaran seperti berikut:

```text
Do or do not there is no try.
I am your Father.
Help me Obi-Wan Kenobi, you're my only hope.
```

Untuk contoh kita sebelumnya, tentu keadaan seperti ini tidak diinginkan. Namun ada pula kasus di mana *keyword* `break` sengaja tidak disertakan. Ini umumnya diterapkan apabila beberapa `case` mengeksekusi kode yang sama. Perhatikan contoh berikut:

```php
$product = 'cucumber';

switch ($product) {
    case 'chicken':
        echo 'meat';
        break;
    case 'beef':
        echo 'meat';
        break;
    case 'carrot':
        echo 'vegetable';
        break;
    case 'cucumber':
        echo 'vegetable';
        break;
    case 'spinach':
        echo 'vegetable';
        break;
}
```

Karena `chicken` dan `beef` harus mengeksekusi kode yang sama, begitu pula dengan `carrot`, `cucumber` dan `spinach`, kita bisa menyederhanakan kode di atas menjadi:

```php
$product = 'cucumber';

switch ($product) {
    case 'chicken':
    case 'beef':
        echo 'meat';
        break;
    case 'carrot':
    case 'cucumber':
    case 'spinach':
        echo 'vegetable';
        break;
}
```

### Keyword Default dalam Switch

*Keyword* `default` dapat kita gunakan untuk menangani kemungkinan saat semua `case` tidak ada yang cocok.

```php
$name = 'jar jar binks';

switch ($name) {
    case 'yoda':
        echo 'Do or do not there is no try.';
        break;
    case 'darth vader':
        echo 'I am your Father.';
        break;
    case 'leia':
        echo "Help me Obi-Wan Kenobi, you're my only hope.";
        break;
    default:
        echo 'Who are you?';
        break;
}
```

Karena tidak ada `case` yang cocok untuk `jar jar binks`, maka blok `default` akan dieksekusi. *Keyword* `default` umumnya ditempatkan di paling akhir agar mudah ditemukan. Karena ditempatkan di paling akhir, sebetulnya *keyword* `break` pada `default` tidak diperlukan.

### Keterbatasan Switch

Tidak semua permasalahan percabangan cocok diselesaikan dengan `switch`. Ia cocok untuk masalah percabangan yang kemungkinan kondisinya diskret atau *categorical*—seperti pada pengelompokan jenis makanan pada contoh sebelumnya.

`switch` tidak cocok jika kemungkinan kondisinya bersifat kontinu atau dalam rentang tertentu. Misalnya untuk masalah pengecekan nilai dengan rentang `0` sampai `100`—di mana murid dinyatakan lulus jika nilainya lebih dari `50`. Kode di bawah ini akan menghasilkan *syntax error*, karena `case` harus diikuti oleh sebuah nilai yang utuh dan bukan potongan perbandingan:

```php
$score = 51;

switch ($score) {
    case <= 50:
        echo 'Failed!';
        break;
    default:
        echo 'Passed!';
        break;
}
```

Dengan `switch ($score)`, kita harus menuliskan semua kemungkinan nilai yang gagal, mulai dari `case 0:` hingga `case 50:`. Bayangkan jika `$score` memiliki rentang dari `0—1000`! Kita memang bisa mengakalinya dengan `switch (true)` dan `case $score <= 50:`, namun `if...else` jauh lebih mudah dibaca:

```php
$score = 51;

if ($score <= 50) {
    echo 'Failed!';
} else {
    echo 'Passed!';
}
```

Perlu diingat juga bahwa `switch` membandingkan nilai dengan operator `==`, sehingga [*type juggling*](/posts/tipe-data-php/#type-juggling) ikut diterapkan.

### Latihan Percabangan Switch

Sebagai latihan, ubah kode pada [latihan `if elseif else`](#latihan-percabangan-dengan-if-else-dan-elseif) sebelumnya ke dalam bentuk `switch`. Simpan ubahan *file* tersebut dengan nama `10_switch.php`.

```php
<?php

$name = 'han solo';

switch ($name) {
    case 'yoda':
        echo 'Do or do not there is no try.';
        break;
    case 'darth vader':
        echo 'I am your Father.';
        break;
    case 'leia':
        echo "Help me Obi-Wan Kenobi, you're my only hope.";
        break;
    case 'han solo':
        echo 'I have a bad feeling about this.';
        break;
    default:
        echo 'Who are you?';
        break;
}
```

### Rangkuman Percabangan Switch

Pada subbab `switch` ini dapat kita simpulkan beberapa hal:

* `switch` digunakan untuk menyelesaikan masalah percabangan yang kemungkinan kondisinya bersifat diskret dan bukan kontinu.
* Saat ada `case` yang cocok, *keyword* `break` digunakan untuk memberitahu PHP kapan harus berhenti mengeksekusi kode pada blok tersebut.
* *Keyword* `default` digunakan untuk menangani kemungkinan kondisi di luar `case` yang dideklarasikan sebelumnya.

## Percabangan dengan Match

Sejak PHP 8.0, ada *keyword* `match` yang mirip dengan `switch` namun lebih ringkas. Berikut contoh pengelompokan makanan sebelumnya dengan `match`:

```php
$product = 'cucumber';

$type = match ($product) {
    'chicken', 'beef' => 'meat',
    'carrot', 'cucumber', 'spinach' => 'vegetable',
};

echo $type; // vegetable
```

Ada tiga perbedaan penting antara `match` dan `switch`:

* `match` menghasilkan sebuah nilai, sehingga hasilnya bisa langsung disimpan ke dalam *variable*. Karenanya ia harus diakhiri dengan titik koma (`;`).
* `match` membandingkan nilai dengan operator `===`, jadi tidak ada *type juggling*.
* `match` hanya menjalankan satu cabang yang cocok. Kita tidak memerlukan `break`, dan beberapa nilai untuk cabang yang sama cukup dipisahkan dengan koma.

### Keyword Default dalam Match

Apabila tidak ada cabang yang cocok, `match` akan menghasilkan *error*:

```php
$product = 'pizza';

// Fatal error: Uncaught UnhandledMatchError: Unhandled match case 'pizza'
$type = match ($product) {
    'chicken', 'beef' => 'meat',
    'carrot', 'cucumber', 'spinach' => 'vegetable',
};
```

Gunakan `default` untuk menangani semua kemungkinan lainnya:

```php
$product = 'pizza';

$type = match ($product) {
    'chicken', 'beef' => 'meat',
    'carrot', 'cucumber', 'spinach' => 'vegetable',
    default => 'unknown',
};

echo $type; // unknown
```

### Match dengan Kondisi

`match` juga bisa digunakan untuk nilai dalam rentang tertentu. Caranya dengan menuliskan `match (true)`, lalu setiap cabangnya berisi sebuah kondisi. Cabang pertama yang bernilai `true` yang akan digunakan:

```php
$score = 75;

$grade = match (true) {
    $score > 90 => 'A',
    $score > 70 => 'B',
    $score > 50 => 'C',
    default => 'Failed!',
};

echo $grade; // B
```

### Latihan Percabangan Match

Ubah kode pada [latihan `switch`](#latihan-percabangan-switch) ke dalam bentuk `match`. Simpan dengan nama `10b_match.php`.

```php
<?php

$name = 'han solo';

echo match ($name) {
    'yoda' => 'Do or do not there is no try.',
    'darth vader' => 'I am your Father.',
    'leia' => "Help me Obi-Wan Kenobi, you're my only hope.",
    'han solo' => 'I have a bad feeling about this.',
    default => 'Who are you?',
};
```

### Rangkuman Percabangan Match

* `match` cocok untuk memilih satu nilai dari beberapa kemungkinan.
* `match` membandingkan nilai dengan operator `===` dan tidak memerlukan `break`.
* Tanpa `default`, nilai yang tidak cocok dengan cabang mana pun akan menghasilkan `UnhandledMatchError`.
* Gunakan `if` jika setiap cabang harus menjalankan beberapa *statement*.
