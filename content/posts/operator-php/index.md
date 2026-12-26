---
languageCode: id
title: "Operator dalam PHP"
date: 2018-04-27T10:04:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Pelajari operator aritmetika, assignment, perbandingan, logika, ternary, hingga null coalescing dalam PHP, lengkap dengan contohnya."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Sesuai namanya, operator digunakan untuk melakukan sebuah operasi pada satu atau beberapa nilai/*variable*.

*Ini adalah bagian 4 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Operator Aritmetika

| Contoh     | Nama Operator | Hasil                                    |
| ---------- |---------------| ---------------------------------------- |
| `+$a`      | Identitas     | Ubah `$a` menjadi `integer` atau `float` |
| `-$a`      | Negasi        | Balik tanda `$a`: positif menjadi negatif, dan sebaliknya |
| `$a + $b`  | Penambahan    | Penjumlahan `$a` dan `$b`                |
| `$a - $b`  | Pengurangan   | Pengurangan `$a` dan `$b`                |
| `$a * $b`  | Perkalian     | Perkalian antara `$a` dan `$b`           |
| `$a / $b`  | Pembagian     | Pembagian antara `$a` dan `$b`          |
| `$a % $b`  | Modulus       | Sisa bagi antara `$a` dan `$b`           |
| `$a ** $b` | Pemangkatan   | `$a` pangkat `$b`                        |

Berikut adalah contoh penggunaannya:

```php
$pi = '3.14'; // Mulanya $pi adalah string.
var_dump(+$pi); // Dengan operator plus (+) kita bisa mendapatkan float: 3.14

var_dump(10 / 2); // Integer: 5
var_dump(10 / 3); // Float: 3.333
var_dump(10 / 2.0); // Float: 5.0

var_dump(10 % 2); // Integer: 0
var_dump(10 % 3); // Integer: 1
var_dump(10 % 7); // Integer: 3

var_dump(5 ** 2); // Integer: 25
var_dump(5 ** 3); // Integer: 125
```

## Operator Assignment

Operator *assignment* (`=`) digunakan untuk memasukkan sebuah nilai ke dalam sebuah *variable*. Kita sudah menggunakannya berkali-kali:

```php
$jedi = 'Luke Skywalker';
```

Untuk mempersingkat, kita juga bisa menggabungkan tanda `=` dengan operator aritmetika:

| Contoh      | Sama dengan     |
| ----------- |---------------- |
| `$a += $b`  | `$a = $a + $b`  |
| `$a -= $b`  | `$a = $a - $b`  |
| `$a *= $b`  | `$a = $a * $b`  |
| `$a /= $b`  | `$a = $a / $b`  |
| `$a %= $b`  | `$a = $a % $b`  |
| `$a **= $b` | `$a = $a ** $b` |

```php
$a = 10;
$a += 40;
var_dump($a); // 50

$a = 10;
$a -= 40;
var_dump($a); // -30

$a = 10;
$a *= -5;
var_dump($a); // -50

$a = 10;
$a /= 2;
var_dump($a); // 5

$a = 10;
$a %= 7;
var_dump($a); // 3

$a = 10;
$a **= 2;
var_dump($a); // 100
```

## Operator Increment & Decrement

Operator *increment* digunakan untuk menambah nilai *variable* sebesar satu. Sebaliknya operator *decrement* digunakan untuk mengurangi nilai *variable* sebesar satu.

| Contoh | Nama Operator    | Hasil                                                  |
| ------ | ---------------- | ------------------------------------------------------ |
| `++$a` | *Pre-increment*  | Tambah `$a` sebesar 1 lalu kembalikan hasilnya         |
| `$a++` | *Post-increment* | Kembalikan nilai `$a` terlebih dahulu baru ditambah 1  |
| `--$a` | *Pre-decrement*  | Kurangi `$a` sebesar 1 lalu kembalikan hasilnya        |
| `$a--` | *Post-decrement* | Kembalikan nilai `$a` terlebih dahulu baru dikurangi 1 |

Perhatikan kode berikut untuk membedakan antara *pre* dan *post*:

```php
$num = 100;
echo ++$num; // 101

$num = 100;
echo $num++; // Yang tercetak tetap: 100
echo $num; // 101

$num = 100;
echo --$num; // 99

$num = 100;
echo $num--; // Yang tercetak tetap: 100
echo $num; // 99
```

## Operator Bitwise

Sesuai namanya, operator *bitwise* digunakan untuk melakukan operasi pada level bit.

| Contoh     | Nama Operator      |
| ---------- | ------------------ |
| `$a & $b`  | And                |
| `$a \| $b` | Or                 |
| `$a ^ $b`  | Xor (Exclusive or) |
| `~ $a`     | Not                |
| `$a << $b` | Shift left         |
| `$a >> $b` | Shift right        |

```php
var_dump(decbin(0b1010 & 0b1001)); // 1000
var_dump(decbin(0b1010 | 0b1001)); // 1011
var_dump(decbin(0b1111 ^ 0b1000)); // 111

var_dump(~10); // -11

var_dump(5 << 1); // 10
var_dump(5 << 2); // 20
var_dump(5 << 3); // 40

var_dump(200 >> 1); // 100
var_dump(200 >> 2); // 50
var_dump(200 >> 3); // 25
```

Penulis pribadi jarang bahkan hampir tidak pernah menggunakan operator *bitwise* saat bekerja dengan kode PHP sehari-hari. Contoh aplikatif dari penggunaan *bitwise* operator ini bisa dilihat dari cara mengatur *error reporting* pada PHP:

```php
// Tampilkan semua jenis error kecuali tipe "notice".
error_reporting(E_ALL & ~E_NOTICE);

// Hanya tampilkan:
// - fatal run-time error
// - run-time warning
// - compile-time parse error
error_reporting(E_ERROR | E_WARNING | E_PARSE);
```

## Operator Perbandingan

Operator perbandingan digunakan untuk membandingkan kedua nilai. Dalam PHP ada beberapa operator perbandingan yang bisa kita gunakan.

| Contoh      | Nama Operator         |
| ----------- | --------------------- |
| `$a == $b`  | Sama                  |
| `$a === $b` | Identik               |
| `$a != $b`  | Tidak sama            |
| `$a <> $b`  | Tidak sama            |
| `$a !== $b` | Tidak identik         |
| `$a < $b`   | Kurang dari           |
| `$a > $b`   | Lebih dari            |
| `$a <= $b`  | Kurang dari atau sama |
| `$a >= $b`  | Lebih dari atau sama  |
| `$a <=> $b` | Spaceship             |

Operator `==` akan menghasilkan nilai `true` jika kedua nilai memiliki nilai yang sama setelah diterapkan [*type juggling*](/posts/tipe-data-php/#type-juggling). Sementara operator `===` hanya akan bernilai `true` jika nilai dan tipe data keduanya sama.

```php
var_dump('10' == 10); // true
var_dump('10' === 10); // false
var_dump(10 === 10); // true

var_dump('10' == '1e1'); // true, karena keduanya string berisi angka 10
var_dump('10' === '1e1'); // false
```

Bagaimana jika *string*-nya bukan berupa angka? Sejak PHP 8.0, angkanyalah yang diubah menjadi *string* terlebih dahulu, baru kemudian keduanya dibandingkan:

```php
var_dump('ewok' == 0); // false
var_dump('10 ewok' == 10); // false
```

> ⚠️ **Hasilnya berbeda pada PHP 7**
>
> Pada PHP versi 7 ke bawah, kedua perbandingan di atas menghasilkan `true` karena *string*-nya yang diubah menjadi angka. Berhati-hatilah saat membaca tutorial atau kode yang sudah lama. Dengan operator `===`, hasilnya selalu sama pada semua versi PHP.

Hal serupa juga berlaku untuk `!=` dan `!==`.

```php
var_dump('10' != 10); // false
var_dump('10' !== 10); // true
```

*Type juggling* juga berlaku untuk operator perbandingan lainnya:

```php
var_dump('15' > 5); // true
var_dump('10' >= 10); // true
var_dump(10 < '10'); // false
var_dump(10 <= '10'); // true

// Dibandingkan sebagai string: karakter "1" lebih kecil dari "5".
var_dump('10 ewok' > 5); // false
```

Operator *spaceship* (`<=>`) baru tersedia sejak PHP versi 7. *Type juggling* juga diterapkan saat menggunakan operator ini. Operator *spaceship* ini bisa menghasilkan nilai *integer* dengan tiga kemungkinan:

1. `0` jika nilai kedua sisi sama.
2. `1` jika nilai di sisi kiri lebih besar daripada sisi kanan.
3. `-1` jika nilai di sisi kiri lebih kecil daripada sisi kanan.

```php
var_dump(10 <=> 10); // 0
var_dump(10 <=> 5); // 1
var_dump(10 <=> 99); // -1

var_dump('10' <=> 10); // 0
var_dump('10' <=> 5); // 1
```

Penerapan *type juggling* pada operator perbandingan kadang dapat membuat kita bingung. Karenanya, biasakan untuk menggunakan `===` dan `!==`. Cek tabel perbandingan untuk beragam tipe data di dokumentasi PHP: [Type Comparison Tables](https://www.php.net/manual/en/types.comparisons.php).

![Why do you use strict comparison?](why-use-strict-comparison.jpg)

## Operator Logika

Ada enam jenis operator logika yang bisa kita gunakan di dalam PHP:

| Contoh      | Nama          | Hasil                                                 |
| ----------- |---------------| ----------------------------------------------------- |
| `!$a`       | Not  | `true` jika `$a` bernilai `false`                              |
| `$a AND $b` | And  | `true` jika `$a` dan `$b` bernilai `true`                      |
| `$a && $b`  | And  | `true` jika `$a` dan `$b` bernilai `true`                      |
| `$a OR $b`  | Or   | `true` jika salah satu atau keduanya bernilai `true`           |
| `$a \|\| $b` | Or   | `true` jika salah satu atau keduanya bernilai `true`           |
| `$a XOR $b` | Xor  | `true` jika `$a` atau `$b` bernilai `true` tapi tidak keduanya |

Operator `AND` dan `&&` memiliki fungsi yang serupa, pun begitu operator `&&` memiliki prioritas yang lebih tinggi dibandingkan operator `AND`. Begitu pula dengan operator `OR` dan `||`—operator `||` memiliki prioritas lebih tinggi daripada `OR`. Cek [prioritas operator](#prioritas-operator).

Perhatikan keluaran dari kode di bawah ini:

```php
var_dump(!true); // false
var_dump(!false); // true

var_dump(true && false); // false
var_dump(true && true); // true

var_dump(true || false); // true
var_dump(true || true); // true
var_dump(false || false); // false

var_dump(true XOR false); // true
var_dump(true XOR true); // false
```

*Type juggling* akan diterapkan bila kita menggunakan tipe data lain selain `boolean`:

```php
var_dump(!''); // true
var_dump(!'   '); // false

var_dump(!0); // true
var_dump(!-10); // false
var_dump(!0.0); // true
var_dump(!0.5); // false
var_dump(!'0'); // true

var_dump(![]); // true
var_dump(![1, 2]); // false

var_dump(10 && 'ewok'); // true
var_dump(10 && ''); // false
```

## Operator Ternary

Operator *ternary* (`?:`) bekerja seperti struktur kontrol [`if...else`](/posts/percabangan-php/#percabangan-dengan-if-elseif-dan-else).

```text
(expression1) ? (expression2) : (expression3)
```

Baris di atas akan dievaluasi sebagai `expression2` apabila `expression1` bernilai `true` setelah diterapkan *type juggling*. Sebaliknya, bila `expression1` bernilai `false`, maka `expression3` yang akan dievaluasi. Perhatikan contoh berikut:

```php
$jedi = 'yoda';

// Output: Do or do not there is no try.
echo $jedi === 'yoda' ? 'Do or do not there is no try.' : 'Hello there!';
```

Karena `expression1` bernilai `true`, maka kita akan mendapatkan keluaran berupa `Do or do not...`. Coba ubah nilai dari *variable* `$jedi`.

```php
$jedi = 'kenobi';

// Output: Hello there!
echo $jedi === 'yoda' ? 'Do or do not there is no try.' : 'Hello there!';
```

Sejak PHP versi 5.3, bagian `expression2` bersifat opsional:

```text
(expression1) ?: (expression3)
```

Baris di atas akan dievaluasi sebagai `expression1` apabila ia bernilai `true` setelah diterapkan *type juggling*. Bila bernilai `false`, maka `expression3` yang akan dievaluasi. Perhatikan contoh berikut:

```php
$jedi = 'Kenobi';

$name = $jedi ?: 'John Doe';

echo $name; // Kenobi
```

Apabila *variable* `$jedi` bernilai `false` (setelah *type juggling*), maka nilai `John Doe` lah yang akan diberikan pada `$name`:

```php
$jedi = '';

$name = $jedi ?: 'John Doe';

echo $name; // John Doe
```

> ⚠️ **Gunakan tanda kurung untuk ternary bertingkat**
>
> Sejak PHP 8.0, menuliskan `$a ? $b : $c ? $d : $e` tanpa tanda kurung akan menghasilkan *fatal error*. Kita harus menuliskannya sebagai `$a ? $b : ($c ? $d : $e)`. Namun untuk kasus seperti ini, [`if...elseif`](/posts/percabangan-php/#percabangan-dengan-if-elseif-dan-else) atau [`match`](/posts/percabangan-php/#percabangan-dengan-match) jauh lebih mudah dibaca.

## Null Coalescing Operator

Ada juga *null coalescing operator* (`??`) yang tersedia sejak PHP versi 7:

```text
(expression1) ?? (expression2)
```

Baris di atas akan dievaluasi menjadi `expression2`, apabila `expression1` bernilai `null` atau tidak tersedia. Apabila `expression1` tidak bernilai `null`, maka `expression1` yang akan dievaluasi.

```php
$jedi = 'Kenobi';

$name = $jedi ?? 'John Doe';

echo $name; // Kenobi
```

Namun jika `$jedi` bernilai `null`, maka `$name` akan bernilai `John Doe`:

```php
$jedi = null;

$name = $jedi ?? 'John Doe';

echo $name; // John Doe
```

Operator ini tidak menampilkan pesan *warning* meski *variable* atau *key* dari *array* di sisi kirinya belum ada. Karenanya ia sering dipakai untuk memberikan nilai *default*:

```php
$yoda = ['name' => 'Yoda'];

echo $yoda['side'] ?? 'light'; // light
```

Ada pula bentuk singkatnya, `??=`, yang mengisi *variable* hanya jika ia bernilai `null` atau belum ada:

```php
$jedi = null;
$jedi ??= 'John Doe';

echo $jedi; // John Doe
```

## Operator String

Ada dua operator *string* yang bisa kita gunakan: `.` dan `.=`. Keduanya sama-sama berfungsi untuk menggabungkan dua buah `string`:

```php
echo 'Luke' . ' ' . 'Skywalker'; // Luke Skywalker

$name = 'Luke';
$name .= ' Skywalker';
echo $name; // Luke Skywalker
```

## Operator Array

PHP juga menyediakan beberapa operator yang bisa digunakan untuk *array*:

| Contoh      | Nama         |
| ----------- |--------------|
| `$a + $b`   | Union        |
| `$a == $b`  | Equality     |
| `$a === $b` | Identity     |
| `$a != $b`  | Inequality   |
| `$a <> $b`  | Inequality   |
| `$a !== $b` | Non-Identity |

Operator `+` akan menggabungkan kedua *array*. Jika kedua *array* memiliki *key* yang sama, maka nilai dari sisi kiri akan digunakan:

```php
print_r([0,1] + [4,4,4]); // [0, 1, 4]

print_r(['name' => 'John'] + ['age' => 20]); // ['name' => 'John', 'age' => 20]
```

Operator `==` akan menghasilkan `true` jika keduanya memiliki pasangan *key*/*value* yang sama setelah diterapkan *type juggling*. Sementara operator `===`, selain mengecek kesamaan nilai, ia juga akan mengecek tipe data serta urutannya.

```php
var_dump([1,2] == [true,'2']); // true
var_dump(['name' => 'John', 'age' => 20] == ['age' => '20', 'name' => 'John']); // true
var_dump(['name' => 'John'] == ['name' => 'john']); // false

var_dump([1,2] === [true,'2']); // false
var_dump(['name' => 'John', 'age' => 20] === ['age' => 20, 'name' => 'John']); // false
var_dump(['name' => 'John', 'age' => 20] === ['name' => 'John', 'age' => 20]); // true
```

Adapun operator `!=`, `<>` dan `!==` merupakan kebalikan dari operator `==` dan `===`.

## Operator Tipe

PHP memiliki satu operator tipe: `instanceof`—ia digunakan untuk mengecek apakah sebuah *variable* merupakan *instance* dari sebuah kelas ataupun kelas turunannya.

```php
$date = new DateTime();
var_dump($date instanceof DateTime); // true
var_dump($date instanceof Exception); // false

$err = new RuntimeException('Some error');
var_dump($err instanceof RuntimeException); // true
var_dump($err instanceof Exception); // true
```

## Error Control Operator

PHP memiliki satu operator untuk mengendalikan *error*: `@`—sesuai namanya ia digunakan untuk "menelan" pesan kesalahan yang bisa terjadi pada sebuah ekspresi. Misalnya kita ingin membuka *file* bernama `unicorn.txt`:

```php
$file = fopen('unicorn.txt', 'r');
```

Jika *file* `unicorn.txt` ini tidak ada, kita akan mendapatkan pesan *warning* seperti di bawah (dengan catatan kita menyertakan *level* `E_WARNING` pada konfigurasi [`error_reporting`](https://www.php.net/manual/en/errorfunc.configuration.php#ini.error-reporting) PHP).

```text
Warning: fopen(unicorn.txt): Failed to open stream: No such file or directory in /foo.php on line 3
```

Untuk menekan pesan *error* seperti di atas, kita bisa gunakan operator `@`:

```php
$file = @fopen('unicorn.txt', 'r');
```

Umumnya operator ini dikombinasikan dengan perintah `die` atau `exit` untuk menghentikan eksekusi program.

```php
$file = @fopen('unicorn.txt', 'r') OR die('Unicorn does not exist ☹');
```

> 💡 Sejak PHP 8.0, operator `@` tidak lagi menyembunyikan *fatal error*. Ia hanya menekan pesan seperti *warning*, *notice*, dan *deprecated*.

## Execution Operator

PHP memiliki satu *execution operator* berupa *backtick* (`` ` ``). Isi di antara *backtick* akan dieksekusi sebagai perintah pada *shell* atau terminal. Sejak PHP 8.5 operator ini sudah *deprecated*, gunakan fungsi [`shell_exec`](https://www.php.net/manual/en/function.shell-exec.php) yang memiliki fungsi sama persis.

`shell_exec` akan mengembalikan `string` yang merupakan *output* terminal dari perintah yang dieksekusi.

```php
echo shell_exec('pwd'); // Mencetak direktori kerja.
echo shell_exec('ls'); // Mencetak daftar direktori dan file pada direktori kerja.
```

Jika menggunakan *backtick*, kita akan mendapatkan pesan seperti berikut:

```text
Deprecated: The backtick (`) operator is deprecated, use shell_exec() instead
```

> ⚠️ **Hati-hati dalam menjalankan perintah terminal**
>
> Jangan pernah memasukkan *input* dari pengguna begitu saja ke dalam `shell_exec`. Ini bisa menjadi celah keamanan yang dieksploitasi untuk menjalankan perintah yang berbahaya pada *server* kita.

## Operator Pipe

PHP 8.5 memperkenalkan operator *pipe* (`|>`). Ia memberikan nilai di sisi kiri sebagai argumen untuk fungsi di sisi kanan:

```php
echo '  yoda  ' |> trim(...) |> ucfirst(...); // Yoda
```

Kita akan membahasnya lebih lanjut setelah mempelajari [fungsi dan *closure*](/posts/closure-php/#pipe-operator).

## Prioritas Operator

Setiap operator dalam PHP memiliki tingkat prioritas yang berbeda. Sama seperti apa yang telah kita pelajari di bangku sekolah dasar, operasi perkalian `*` akan didahulukan sebelum operasi penjumlahan `+`:

```php
var_dump(2 + 10 * 5); // 52

var_dump(5 * 10 ** 2); // 500
```

Cek dokumentasi PHP untuk daftar lengkap prioritas operator: [Operator Precedence](https://www.php.net/manual/en/language.operators.precedence.php).

Kita juga bisa menggunakan tanda kurung `(...)` untuk mengelompokkan operasi. Ini sangat berguna saat kita ragu dengan prioritas operator yang akan dijalankan.

```php
var_dump((2 + 10) * 5); // 60

var_dump((5 * 10) ** 2); // 2500
```

## Latihan Menggunakan Operator

Untuk melatih penggunaan operator, buatlah *file* PHP baru dan beri nama `08_operators.php`:

```php
<?php

// Arithmetic operators.
var_dump((10 + 20 - 5) * 4); // 100
var_dump(10 / 4); // 2.5
var_dump(10 % 4); // 2
var_dump(10 % 2); // 0
var_dump(-10 % 7); // -3
var_dump(5 ** 2); // 25

// Assignment operators.
$a = 100;
$a += 100;
var_dump($a); // 200

$a = 100;
$a -= 150;
var_dump($a); // -50

$a = 10;
$a *= -2.5;
var_dump($a); // -25

$a = 10;
$a /= 2;
var_dump($a); // 5

$a = 10;
$a %= 4;
var_dump($a); // 2

$a = 2;
$a **= 4;
var_dump($a); // 16

// Increment & decrement.
$num = 100;
var_dump(++$num); // 101

$num = 100;
var_dump($num++); // 100
var_dump($num); // 101

$num = 100;
var_dump(--$num); // 99

$num = 100;
var_dump($num--); // 100
var_dump($num); // 99

// Comparison operators.
var_dump('10' == 10); // true
var_dump('10 klingon' == 10); // false
var_dump('klingon' == 0); // false
var_dump('   1' == 1); // true

var_dump('10' === 10); // false
var_dump(10.0 === 10); // false
var_dump(10 === 10); // true

var_dump(10 >= 10.0); // true
var_dump('15' > 10); // true
var_dump(-10 <= -11); // false

var_dump(10.0 <=> 10); // 0
var_dump(10 <=> 5); // 1
var_dump(10 <=> 99); // -1

// Null coalescing operator.
$captain = null;
var_dump($captain ?? 'Kirk'); // "Kirk"

// Logical operators.
var_dump(!true); // false
var_dump(!100); // false
var_dump(!0.0); // true

var_dump(true && false); // false
var_dump(true && true); // true
var_dump(!0.0 && 'Romulan'); // true

var_dump(true || false); // true
var_dump(true || true); // true
var_dump(false || false); // false
var_dump(!0 || false); // true
```

## Rangkuman Operator dalam PHP

Dari subbab operator ini, kita bisa simpulkan beberapa poin utama:

* Operator aritmetika digunakan untuk melakukan operasi aritmetika seperti penambahan, perkalian hingga pemangkatan.
* Operator *assignment* digunakan untuk memberikan nilai pada suatu *variable*. Untuk mempersingkat, operator ini bisa digabungkan dengan operator aritmetika.
* Operator *increment* digunakan untuk menambah nilai dari *variable* sebesar satu. Sebaliknya *decrement* digunakan untuk mengurangi nilai *variable* sebesar satu.
* Operator *bitwise* digunakan untuk melakukan operasi pada tingkatan bit.
* Operator `==` dan `!=` akan membandingkan nilai setelah diterapkan *type juggling*. Sementara `===` dan `!==` akan mempertimbangkan nilai sekaligus tipe datanya.
* Setiap operator dalam PHP memiliki tingkat prioritas yang berbeda-beda. Contohnya operator `*` akan didahulukan sebelum operator `+` atau `-`.
