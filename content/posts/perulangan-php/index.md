---
languageCode: id
title: "Perulangan PHP: While, For, dan Foreach"
date: 2018-04-27T10:06:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar mengulang kode dalam PHP dengan while, do-while, for, dan foreach, termasuk cara menggunakan break dan continue."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Bagaimana jika kita harus menjalankan kode yang sama berkali-kali? Untuk itulah perulangan atau *loop* digunakan. PHP menyediakan empat jenis perulangan: `while`, `do-while`, `for`, dan `foreach`.

*Ini adalah bagian 6 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Perulangan dengan While

Perulangan digunakan untuk mengeksekusi suatu blok kode berkali-kali selama kondisi yang disyaratkan terpenuhi. Salah satu *keyword* perulangan yang bisa kita gunakan dalam PHP adalah `while`:

```text
while (condition)
    body
```

Blok `body` akan dieksekusi berulang kali selama `condition` terpenuhi (bernilai `true`). Berikut contoh sederhananya:

```php
$num = 0;

while ($num < 5)
    echo 'Number: ' . $num++ . "\n";
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

Sama halnya dengan blok `if`, meski hanya ada satu *statement* pada blok `body`, dianjurkan untuk selalu menggunakan kurung kurawal dan indentasi:

```php
$num = 0;

while ($num < 5) {
    echo 'Number: ' . $num++ . "\n";
}
```

Pada contoh di atas, nilai dari *variable* `$num` bertambah satu di setiap perulangan. Perulangan baru berhenti saat nilai `$num` mencapai `5`. Kita juga bisa membalik perulangan di atas:

```php
$num = 4;

while ($num >= 0) {
    echo 'Number: ' . $num-- . "\n";
}
```

Kita akan mendapatkan *output* seperti berikut:

```shell
Number: 4
Number: 3
Number: 2
Number: 1
Number: 0
```

### Infinite Loop pada Perulangan While

*Infinite loop* atau perulangan tak hingga bisa terjadi pada `while` jika kondisi yang disyaratkan selalu bernilai `true`—mengakibatkan kode pada blok `body` dieksekusi terus menerus. Umumnya ini terjadi karena kita lupa untuk mengubah nilai *variable* yang digunakan pada syarat kondisi perulangan:

```php
$num = 0;

while ($num < 5) {
    echo $num + 1;
}
```

Pada contoh kode di atas, nilai dari `$num` tetap `0`. Blok `body` akan dieksekusi terus menerus dan kita akan mendapati deretan angka `1` tercetak di terminal.

### Keyword Break pada Perulangan While

Dalam blok `while`, kita juga bisa menggunakan *keyword* `break` untuk keluar dari perulangan—meski `condition` masih bernilai `true`.

```php
$num = 0;

while (true) {
    echo 'Number: ' . $num++ . "\n";

    if ($num >= 5) {
        break;
    }
}
```

Meski ekspresi kondisi selalu bernilai `true`, pada blok `body` kita mengecek nilai *variable* `$num`. Apabila nilai `$num` lebih dari atau sama dengan `5`, kita hentikan perulangan dengan menggunakan *keyword* `break`. Berikut keluaran dari kode di atas:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

### Keyword Continue pada Perulangan While

Ada juga *keyword* `continue`—ia digunakan untuk menghentikan eksekusi kode pada siklus perulangan yang tengah berlangsung dan melanjutkan perulangan pada iterasi berikutnya (selama kondisi masih bernilai `true` tentunya).

```php
$num = 0;

while ($num < 10) {
    $num++;

    if (0 !== $num % 2) {
        continue;
    }

    echo "Number: $num\n";
}
```

Pada contoh kode di atas, kode `Number: $num\n` tidak akan dieksekusi apabila `$num` bernilai ganjil. Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti di bawah ini:

```shell
Number: 2
Number: 4
Number: 6
Number: 8
Number: 10
```

### Gaya Lain Penulisan Perulangan While

Perulangan `while` juga memiliki alternatif penulisan yang lain:

```php
$num = 0;

while ($num < 5):
    echo 'Number: ' . $num++ . "\n";
endwhile;
```

Perhatikan bagaimana kurung kurawal pembuka digantikan dengan titik dua (`:`) dan kurung kurawal penutup diganti dengan `endwhile`. Panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/) menganjurkan kita untuk selalu menggunakan kurung kurawal.

Apabila dijalankan, kode di atas akan menghasilkan *output* yang sama:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

### Type Juggling pada Perulangan While

Seperti pada `if` dan `elseif`, *type juggling* juga diberlakukan pada kondisi blok `while`:

```php
// Condition is TRUE. ✅
while (-1) {
    echo 'Condition is TRUE.';
    break;
}

// Won't be executed. ❌
while ('0') {
    echo 'Condition is TRUE.';
    break;
}

// Won't be executed. ❌
while (0.0) {
    echo 'Condition is TRUE.';
    break;
}

// Condition is TRUE. ✅
while ('0.0') {
    echo 'Condition is TRUE.';
    break;
}

// Won't be executed. ❌
while ('') {
    echo 'Condition is TRUE.';
    break;
}

// Condition is TRUE. ✅
while ('   ') {
    echo 'Condition is TRUE.';
    break;
}
```

### Latihan Perulangan While

Untuk melatih penggunaan `while`, buatlah program untuk mencetak bilangan ganjil antara `0` sampai `10`. Beri nama *file* baru ini dengan `11_while_loop.php`.

```php
<?php

// Approach #1
$num = 0;

while ($num <= 10) {
    if (0 !== $num % 2) {
        echo "Odd number: $num\n";
    }

    $num++;
}

// Approach #2 - Bad example, not straight forward for our simple case.
$num = 0;

while (true) {
    if (0 !== $num % 2) {
        echo "Odd number: $num\n";
    }

    if ($num++ >= 10) {
        break;
    }
}

// Approach #3 - Bad example too, not straight forward for our simple case.
$num = 0;

while ($num <= 10) {
    if (0 === $num % 2) {
        $num++;
        continue;
    }

    echo 'Odd number: ' . $num++ . "\n";
}

// Approach #4 - with increment of 2.
$num = 1;

while ($num < 10) {
    echo "Odd number: $num\n";
    $num += 2;
}
```

Selanjutnya dengan perulangan `while`, buatlah program yang dapat mencetak keluaran seperti berikut pada terminal:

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
```

Simpan *file* ini dengan nama `12_while_loop_triangle.php`.

```php
<?php

$row = 0;

while ($row < 10) {
    $row++;
    $col = 0;
    $stars = '';

    while ($col < $row) {
        $col++;
        $stars .= '*';
    }

    echo "$stars\n";
}
```

### Rangkuman Perulangan While

Beberapa hal yang dapat kita rangkum dari subbab `while`:

* Blok `body` pada perulangan `while` akan terus dieksekusi selama kondisi yang disyaratkan terpenuhi (bernilai `true`).
* *Infinite loop* dapat terjadi saat kondisi yang disyaratkan selalu bernilai `true` dan tidak ada mekanisme yang diterapkan untuk keluar dari perulangan tersebut (tidak menggunakan *keyword* `break`).
* *Infinite loop* umumnya terjadi karena kita lupa untuk mengubah nilai *variable* yang digunakan pada syarat kondisi perulangan, akibatnya kondisi yang diterapkan selalu bernilai `true`.
* *Keyword* `break` digunakan untuk keluar dari perulangan.
* *Keyword* `continue` digunakan untuk menghentikan eksekusi pada siklus perulangan yang tengah berlangsung dan melanjutkan perulangan pada iterasi berikutnya (selama kondisi perulangannya masih bernilai `true`).

![While Loop](while-loop.gif)

## Perulangan Do-While

Perulangan dengan `do-while` hampir sama dengan `while`, hanya saja pengecekan kondisi (`condition`) pada `do-while` dilakukan pada bagian akhir di setiap perulangan—setelah `body` dieksekusi.

```text
do {
    body
} while (condition);
```

Berikut contoh implementasinya:

```php
$num = 0;

do {
    echo 'Number: ' . $num++ . "\n";
} while ($num < 5);
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti di bawah:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

Struktur `do-while` yang mengecek kondisi perulangan setelah blok `body`, menjamin kode pada blok `body` dieksekusi setidaknya satu kali—meski kondisi perulangannya tidak terpenuhi.

```php
$num = 0;

do {
    echo 'I will be executed once.';
} while ($num > 100);
```

Meski nilai `$num` tidak memenuhi syarat perulangan, blok `body` pada kode di atas tetap dieksekusi sebanyak satu kali. Kita akan mendapatkan keluaran seperti di bawah:

```shell
I will be executed once.
```

Berbeda dengan perulangan `while`, jika kondisi tidak terpenuhi pada perulangan pertama, kode pada blok `body` tidak akan dijalankan sama sekali:

```php
$num = 0;

while ($num > 100) {
    echo "I won't be executed.";
}
```

Salah satu contoh pemanfaatannya adalah pada aplikasi *command line*, di mana kita meminta sebuah *input* dari pengguna dengan syarat tertentu.

```php
$evenNumber = null;

do {
    $evenNumber = (int) readline('Please enter an even number: ');
} while ($evenNumber % 2 !== 0);

echo "You entered: $evenNumber";
```

Apabila dijalankan pada terminal, kode di atas akan meminta masukan angka genap dari pengguna. Perulangan `do-while` baru akan berhenti saat pengguna memasukkan angka genap. Fungsi [`readline`](https://www.php.net/manual/en/function.readline.php) digunakan untuk membaca satu baris masukan dari pengguna. Hasilnya selalu berupa *string*, karenanya kita mengubahnya menjadi *integer* dengan `(int)`. Tanpa `(int)`, masukan yang bukan angka seperti `ewok` akan menghasilkan `TypeError`. Perlu diingat bahwa `(int) 'ewok'` menghasilkan `0`, sehingga masukan seperti ini akan dianggap sebagai angka genap.

```shell
Please enter an even number: 1
Please enter an even number: 7
Please enter an even number: 8
You entered: 8
```

Dengan perulangan `while` kita harus menggunakan fungsi `readline` di dua tempat:

```php
$evenNumber = (int) readline('Please enter an even number: ');

while ($evenNumber % 2 !== 0) {
    $evenNumber = (int) readline('Please enter an even number: ');
}

echo "You entered: $evenNumber";
```

Atau harus menggunakan pengecekan kondisi yang lebih rumit:

```php
$evenNumber = null;

while ($evenNumber === null || $evenNumber % 2 !== 0) {
    $evenNumber = (int) readline('Please enter an even number: ');
}

echo "You entered: $evenNumber";
```

### Infinite Loop pada Perulangan Do-While

Seperti pada `while`, *infinite loop* umumnya terjadi pada `do-while` karena kita lupa untuk mengubah nilai *variable* yang digunakan pada pengecekan kondisi:

```php
$num = 0;

do {
    echo $num + 1;
} while ($num < 5);
```

Kode di atas akan terus menerus mencetak angka `1`. Kondisi `$num < 5` akan selalu bernilai `true` pada tiap perulangan karena *variable* `$num` tidak berubah dan selalu bernilai `0`.

### Keyword Break pada Perulangan Do-While

Sama halnya dengan blok `while`, kita juga bisa menggunakan *keyword* `break` pada `do-while` untuk keluar dari perulangan.

```php
$num = 0;

do {
    echo 'Number: ' . $num++ . "\n";

    if ($num >= 5) {
        break;
    }
} while (true);
```

Pada kode di atas, perulangan `do-while` akan berhenti saat nilai `$num` lebih dari atau sama dengan `5`. Kita akan mendapatkan keluaran seperti berikut:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

### Keyword Continue pada Perulangan Do-While

*Keyword* `continue` pun dapat kita gunakan dalam blok `do-while`. Fungsinya sama: untuk menghentikan eksekusi kode pada perulangan yang tengah berlangsung dan langsung melanjutkan perulangan pada iterasi berikutnya (selama kondisinya masih `true`).

```php
$num = 0;

do {
    $num++;

    if (0 !== $num % 2) {
        continue;
    }

    echo "Number: $num\n";
} while ($num < 10);
```

Pada contoh di atas, blok kode `echo "Number: $num\n"` tidak akan dieksekusi saat nilai dari `$num` ganjil. Hasilnya kita akan mendapatkan keluaran berupa angka-angka genap:

```shell
Number: 2
Number: 4
Number: 6
Number: 8
Number: 10
```

### Latihan Perulangan Do-While

Untuk latihan, ubah kode pada [latihan perulangan `while`](#latihan-perulangan-while) dengan menggunakan *keyword* `do-while` lalu simpan dengan nama `13_do_while_loop.php`.

```php
<?php

// Approach #1
$num = 0;

do {
    if (0 !== $num % 2) {
        echo "Odd number: $num\n";
    }

    $num++;
} while ($num <= 10);

// Approach #2 - Bad example, not straight forward for our simple case.
$num = 0;

do {
    if (0 !== $num % 2) {
        echo "Odd number: $num\n";
    }

    if ($num++ >= 10) {
        break;
    }
} while (true);

// Approach #3 - Bad example too, not straight forward for our simple case.
$num = 0;

do {
    if (0 === $num % 2) {
        $num++;
        continue;
    }

    echo 'Odd number: ' . $num++ . "\n";
} while ($num <= 10);

// Approach #4 - with increment of 2.
$num = 1;

do {
    echo "Odd number: $num\n";
    $num += 2;
} while ($num < 10);
```

Dengan memanfaatkan `do-while`, buat juga program untuk mencetak keluaran seperti berikut:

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
```

Simpan *file* ini dengan nama `14_do_while_loop_triangle.php`.

```php
<?php

$row = 0;

do {
    $row++;
    $col = 0;
    $stars = '';

    do {
        $col++;
        $stars .= '*';
    } while ($col < $row);

    echo "$stars\n";
} while ($row < 10);
```

### Rangkuman Perulangan Do-While

Dari subbab `do-while` ini bisa kita simpulkan poin-poin berikut:

* Perulangan `do-while` mirip dengan `while`, hanya saja pengecekan kondisi dilakukan pada bagian akhir—setelah blok `body` dieksekusi.
* Perulangan `do-while` menjamin kode pada blok `body` dieksekusi satu kali meski kondisi perulangannya tidak terpenuhi.
* Sama seperti `while`, kita bisa menggunakan *keyword* `break` dan `continue` pada perulangan `do-while`.

## Perulangan dengan For

*Keyword* perulangan lainnya yang bisa kita gunakan adalah `for`.

```text
for (expression1; condition; expression2)
    body
```

Sebuah blok perulangan `for`, bisa dibagi ke dalam 4 bagian:

1. `expression1`: Sebuah ekspresi yang akan dijalankan hanya satu kali di awal perulangan. Ekspresi ini akan tetap dijalankan meski kondisi yang disyaratkan tidak terpenuhi. Umumnya digunakan untuk menginisiasi *variable* yang digunakan dalam perulangan.
2. `condition`: Ekspresi kondisi yang menjadi syarat untuk perulangan.
3. `expression2`: Ekspresi yang akan dieksekusi di tiap akhir perulangan. Umumnya digunakan untuk mengubah nilai *variable* yang digunakan dalam perulangan.
4. `body`: Blok kode yang akan dieksekusi jika `condition` terpenuhi (bernilai `true`).

Contoh sederhana penggunaannya:

```php
for ($i = 0; $i < 5; $i++)
    echo "Number: $i\n";
```

Apabila kode di atas dijalankan, kita akan mendapat keluaran seperti berikut:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

Apabila blok `body` hanya terdiri dari satu *statement*, kita tidak diharuskan untuk menggunakan kurung kurawal (`{...}`). Pun begitu, panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/) mengharuskan kita untuk selalu menggunakan kurung kurawal dan indentasi 4 spasi untuk blok `for`:

```php
for ($i = 0; $i < 5; $i++) {
    echo "Number: $i\n";
}
```

Kita juga bisa melakukan perulangan "mundur"—dari angka `4` ke angka `0`:

```php
for ($i = 4; $i >= 0; $i--) {
    echo "Number: $i\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan hasil seperti berikut:

```shell
Number: 4
Number: 3
Number: 2
Number: 1
Number: 0
```

Bagian `expression2`, tidak melulu harus menggunakan operator *increment* atau *decrement*. Kita bisa menggunakan operator *assignment* seperti pada contoh berikut:

```php
for ($i = 1; $i <= 10; $i += 2) {
    echo "Odd number: $i\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran berupa deretan angka ganjil:

```shell
Odd number: 1
Odd number: 3
Odd number: 5
Odd number: 7
Odd number: 9
```

### Keyword Break pada Perulangan For

Sama halnya seperti perulangan `while` atau `do-while`, kita juga bisa menggunakan *keyword* `break` pada perulangan `for`. Keyword `break` ini digunakan untuk keluar dari perulangan:

```php
for ($i = 0; $i <= 10; $i++) {
    if ($i >= 4) {
        break;
    }

    echo "Number: $i\n";
}
```

Apabila dijalankan, kode di atas akan mencetak angka `0` sampai `3` saja:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
```

Hal ini terjadi karena saat nilai *variable* `$i` sama dengan `4`, *keyword* `break` akan dieksekusi sehingga perulangan terhenti.

### Keyword Continue pada Perulangan For

*Keyword* `continue` juga memiliki fungsi yang sama pada blok perulangan `for`. Ia akan berhenti mengeksekusi kode pada perulangan yang tengah berlangsung dan langsung melanjutkannya pada iterasi perulangan berikutnya (selama `condition` masih `true`).

```php
for ($i = 1; $i <= 10; $i++) {
    if (0 !== $i % 2) {
        continue;
    }

    echo "Even number: $i\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan deretan angka genap:

```shell
Even number: 2
Even number: 4
Even number: 6
Even number: 8
Even number: 10
```

### Gaya Lain Penulisan Perulangan For

Perulangan `for` juga memiliki alternatif gaya penulisan lainnya:

```php
for ($i = 0; $i < 5; $i++):
    echo "Number: $i\n";
endfor;
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran yang serupa:

```shell
Number: 0
Number: 1
Number: 2
Number: 3
Number: 4
```

Meski diperbolehkan, gunakanlah selalu versi dengan kurung kurawal (`{...}`). Pun begitu, gaya penulisan seperti ini acap kali kita temukan pada templat-templat WordPress.

### Tiga Ekspresi dalam Perulangan For Bersifat Opsional

Tahukah kamu bahwa tiga ekspresi dalam `for`: `expression1`, `condition` dan `expression2` bersifat opsional atau bisa ditinggalkan?

Contoh kode berikut akan mengakibatkan *infinite loop*, di mana nilai `$i` terus bertambah di tiap perulangan. Akan tercetak: `0123456...` dan seterusnya.

```php
$i = 0;

for (;;) {
    echo $i++;
}
```

Kita juga boleh hanya menyediakan sebagian dari ekspresi yang digunakan *keyword* `for`:

```php
$i = 0;

for (;$i < 5;) {
    echo $i++;
}
```

Kode di atas akan mencetak: `01234`. Perhatikan kembali contoh implementasi perulangan `for` kita yang pertama:

```php
for ($i = 0; $i < 5; $i++) {
    echo "Number: $i\n";
}
```

Kode perulangan di atas, bisa juga diubah ke dalam bentuk seperti di bawah ini (tentu kode di bawah jauh lebih sulit untuk dipahami):

```php
$i = 0;

for (;;) {
    if ($i >= 5) {
        break;
    }

    echo "Number: $i\n";
    $i++;
}
```

### Latihan Perulangan For

Untuk latihan buatlah *file* baru dengan nama `15_for_loop.php`. Kemudian ketikkan kode berikut untuk mencetak angka-angka ganjil antara `0` sampai `10`:

```php
<?php

// Approach #1
for ($i = 0; $i <= 10; $i++) {
    if (0 !== $i % 2) {
        echo "Odd number: $i\n";
    }
}

// Approach #2 - Bad example too, not straight forward for our simple case.
for ($i = 0; $i <= 10; $i++) {
    if (0 === $i % 2) {
        continue;
    }

    echo "Odd number: $i\n";
}

// Approach #3 - with increment of 2.
for ($i = 1; $i <= 10; $i += 2) {
    echo "Odd number: $i\n";
}
```

Selanjutnya, dengan menggunakan perulangan `for`, buatlah program yang dapat mencetak keluaran seperti berikut:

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
```

Simpan *file* dengan nama `16_for_loop_triangle.php`.

```php
<?php

for ($row = 1; $row <= 10; $row++) {
    $stars = '';

    for ($col = 0; $col < $row; $col++) {
        $stars .= '*';
    }

    echo "$stars\n";
}
```

### Rangkuman Perulangan For

Poin-poin yang dapat kita simpulkan dari subbab `for` ini adalah:

* `expression1` yang menjadi bagian pertama dari perulangan `for` akan dijalankan satu kali di awal perulangan. Ia akan tetap dieksekusi meski kondisi yang disyaratkan tidak terpenuhi.
* `condition` yang merupakan bagian kedua dari perulangan `for` berisi ekspresi yang menjadi syarat perulangan.
* `expression2`—bagian ketiga dari perulangan `for`—akan dieksekusi di setiap akhir siklus perulangan.
* Kode pada blok `body` akan dieksekusi terus menerus selama kondisi perulangan terpenuhi (bernilai `true`).
* *Keyword* `break` dapat digunakan untuk keluar dari perulangan meski kondisi yang disyaratkan masih terpenuhi.
* *Keyword* `continue` digunakan untuk menghentikan eksekusi kode pada perulangan yang tengah berlangsung dan melanjutkannya pada iterasi perulangan berikutnya (selama kondisi perulangan masih bernilai `true`).
* Ketiga ekspresi pada `for`: `expression1`, `condition`, dan `expression2` bersifat opsional.
## Perulangan dengan Foreach

*Keyword* perulangan yang terakhir adalah `foreach`. Ia digunakan untuk mengakses setiap elemen dari sebuah [*array*](/posts/tipe-data-php/#array), satu per satu:

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

foreach ($jedis as $jedi) {
    echo "$jedi\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
Yoda
Mace Windu
Kenobi
```

Dengan `foreach` kita tidak perlu menghitung jumlah elemen ataupun mengubah nilai *variable* secara manual, sehingga tidak ada risiko *infinite loop*. *Keyword* `break` dan `continue` juga bisa digunakan. Kita akan membahasnya lebih lanjut pada bagian [perulangan dengan *array*](/posts/array-php/#perulangan-dengan-array).
