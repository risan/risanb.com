---
languageCode: id
title: "Bekerja dengan Array dalam PHP"
date: 2018-04-27T10:12:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Belajar mengakses, menambah, mengubah, menghapus, dan menggabungkan array dalam PHP, hingga array_map, array_filter, dan array_reduce."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian terakhir ini kita akan belajar bekerja dengan *array*: mengakses, menambah, mengubah, hingga menyaring elemen-elemennya.

*Ini adalah bagian 12 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

Seperti yang telah kita bahas di [bab tipe data](/posts/tipe-data-php/#array), *array* atau larik dapat menampung deretan data:

```php
// Dengan perintah array.
$siths = array('Darth Vader', 'Darth Maul', 'Kylo Ren');

// Short syntax.
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];
```

## Key dan Value dalam Array

Setiap elemen *array* terdiri dari pasangan *key* (kunci) dan *value* (nilai). *Key* dalam *array* hanya boleh bertipe *integer* ataupun *string*. Sementara *value* boleh bertipe apa saja, bahkan bertipe *array* sekalipun (dinamakan *array* multidimensi).

```text
[
    key1 => value1,
    key2 => value2,
    key3 => value3,
]
```

Namun pada kedua contoh sebelumnya, kita hanya memberikan porsi *value*-nya saja. *Key* dari kedua *array* sebelumnya secara implisit akan berupa *integer* yang dimulai dari `0`. Gunakan fungsi `print_r` untuk melihat pasangan `key` dan `value` dari kedua *array* di atas:

```php
$siths = array('Darth Vader', 'Darth Maul', 'Kylo Ren');
print_r($siths);

// Array
// (
//     [0] => Darth Vader
//     [1] => Darth Maul
//     [2] => Kylo Ren
// )

$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];
print_r($jedis);

// Array
// (
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kenobi
// )
```

Nilai `0`, `1`, dan `2` adalah *key* dari *array*. Perhatikan bagaimana nilai *key* bertambah sesuai dengan posisi elemen tersebut di dalam *array*. *Array* dengan *key* berupa *integer* berurut seperti ini biasa disebut dengan *indexed array*.

Kita dapat menyertakan nilai dari *key* untuk mendeklarasikan sebuah *associative array* (larik asosiatif):

```php
$vader = array(
    'name' => 'Darth Vader',
    'age' => 45,
);

$yoda = [
    'name' => 'Yoda',
    'age' => 900,
];
```

> 🎨 **Koma pada item terakhir array**
>
> Koma pada item terakhir *array* tidaklah wajib. Namun panduan [PER Coding Style](https://www.php-fig.org/per/coding-style/#26-trailing-commas) mengharuskannya untuk *array* yang ditulis lebih dari satu baris. Dengan begitu, menambahkan item baru tidak perlu mengubah baris sebelumnya.

Dalam PHP kita bahkan bisa mencampurkan *key* bertipe *string* dengan *key* bertipe *integer*:

```php
$yoda = [
    'name' => 'Yoda',
    'age' => 900,
    23 => 'foo',
];
```

![Arrays start at one](arrays-start-at-1.png)

## Mengecek Apakah Key Tersedia dalam Array

Untuk mengecek apakah sebuah *key* tersedia dalam *array*, kita bisa menggunakan fungsi [`array_key_exists`](https://www.php.net/manual/en/function.array-key-exists.php):

```text
array_key_exists(mixed $key, array $array): bool
```

Berikut contoh penggunaannya:

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

var_dump(array_key_exists(2, $jedis)); // true
var_dump(array_key_exists(3, $jedis)); // false

$yoda = ['name' => 'Yoda', 'age' => 900];

var_dump(array_key_exists('age', $yoda)); // true
var_dump(array_key_exists('dark_side', $yoda)); // false
```

Fungsi `array_key_exists` akan mengembalikan nilai `true` selama *key* tersedia dalam *array*—meski nilainya `null` sekalipun. Berbeda dengan fungsi [`isset`](https://www.php.net/manual/en/function.isset.php), meski *key* tersedia dalam *array* ia akan mengembalikan nilai `false` apabila *value*-nya `null`:

```php
$yoda = ['name' => 'Yoda', 'dark_side' => null];

var_dump(array_key_exists('dark_side', $yoda)); // true
var_dump(isset($yoda['dark_side'])); // false
```

## Mengakses Elemen Array

Untuk mengakses elemen di dalam *array*, kita gunakan *key* dari elemen tersebut.

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

var_dump($jedis[0]); // Yoda
var_dump($jedis[1]); // Mace Windu
var_dump($jedis[2]); // Kenobi

$yoda = ['name' => 'Yoda', 'age' => 900];

var_dump($yoda['name']); // Yoda
var_dump($yoda['age']); // 900
```

Apabila kita mencoba untuk mengakses elemen *array* yang *key*-nya tidak tersedia, kita akan mendapatkan pesan *warning* dan nilainya menjadi `null`:

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

echo $jedis[5]; // Warning: Undefined array key 5

$yoda = ['name' => 'Yoda', 'age' => 900];

echo $yoda['dark_side']; // Warning: Undefined array key "dark_side"
```

Kita dapat menggunakan fungsi [`array_key_exists`](#mengecek-apakah-key-tersedia-dalam-array) atau [`isset`](https://www.php.net/manual/en/function.isset.php) untuk mengecek terlebih dahulu apakah elemen *array* yang ingin kita akses tersedia atau tidak.

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

if (array_key_exists(5, $jedis)) {
    echo "Jedi number 6: $jedis[5]\n";
} else {
    echo "Jedi number 6 does not exist.\n";
}

$yoda = ['name' => 'Yoda', 'age' => 900];

if (isset($yoda['dark_side'])) {
    echo "Yoda's dark side: $yoda[dark_side]\n";
} else {
    echo "Yoda's dark side does not exist.\n";
}
```

Apabila dijalankan, kita akan mendapatkan keluaran:

```text
Jedi number 6 does not exist.
Yoda's dark side does not exist.
```

Jika kita hanya membutuhkan nilai pengganti, [*null coalescing operator*](/posts/operator-php/#null-coalescing-operator) jauh lebih ringkas:

```php
$yoda = ['name' => 'Yoda', 'age' => 900];

echo $yoda['dark_side'] ?? 'none'; // none
```

### Mengakses Elemen Pertama dan Terakhir

Sejak PHP 8.5, kita bisa menggunakan fungsi [`array_first`](https://www.php.net/manual/en/function.array-first.php) dan [`array_last`](https://www.php.net/manual/en/function.array-last.php). Keduanya juga bisa digunakan pada *array* asosiatif, dan mengembalikan `null` jika *array*-nya kosong:

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

var_dump(array_first($jedis)); // Yoda
var_dump(array_last($jedis)); // Kenobi
var_dump(array_first([])); // NULL
```

### Menyimpan Elemen ke Beberapa Variable

Kita bisa langsung memasukkan elemen-elemen *array* ke dalam beberapa *variable* sekaligus. Teknik ini dinamakan *destructuring*:

```php
// Berdasarkan urutannya.
[$first, $second] = ['Yoda', 'Mace Windu'];

echo $second; // Mace Windu

// Berdasarkan key-nya.
['name' => $name, 'age' => $age] = ['name' => 'Yoda', 'age' => 900];

echo "$name is $age years old"; // Yoda is 900 years old
```

## Array Multidimensi

*Array* multidimensi adalah *array* yang berisi *array* lainnya:

```php
$matrix = [
    [23, 27, 29],
    [10, 20, 30],
    [-2, -4, -6],
];

var_dump($matrix[1][2]); // 30

$animals = [
    'mammals' => ['panda', 'whale', 'cat'],
    'birds' => ['eagle', 'owl', 'penguins'],
];

var_dump($animals['birds'][2]); // penguins

$meals = [
    'not_healthy' => [
        'foods' => ['🍔', '🍕'],
        'drinks' => ['🥤'],
    ],
    'healthy' => [
        'foods' => ['🥦', '🍆'],
        'drinks' => ['🍵', '🥛'],
    ],
];

var_dump($meals['healthy']['foods'][1]); // 🍆
```

## Menghitung Jumlah Elemen dalam Array

Kita dapat menghitung jumlah elemen dalam sebuah *array* dengan menggunakan fungsi [`count`](https://www.php.net/manual/en/function.count.php):

```text
count(Countable|array $value, int $mode = COUNT_NORMAL): int
```

* `$value`: *Array* atau objek dari kelas yang mengimplementasikan *interface* [`Countable`](https://www.php.net/manual/en/class.countable.php).
* `$mode`: Parameter opsional yang menentukan mode yang digunakan. Berikan nilai `COUNT_RECURSIVE` atau `1` untuk menghitung jumlah elemen secara rekursif dalam sebuah *array* multidimensi.

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];
var_dump(count($jedis)); // 3

$yoda = ['name' => 'Yoda', 'age' => 900];
var_dump(count($yoda)); // 2

$matrix = [
    [23, 27, 29],
    [10, 20, 30],
    [-2, -4, -6],
];

var_dump(count($matrix)); // 3
var_dump(count($matrix, COUNT_RECURSIVE)); // 12

$animals = [
    'mammals' => ['panda', 'whale', 'cat'],
    'birds' => ['eagle', 'owl', 'penguins'],
];

var_dump(count($animals)); // 2
var_dump(count($animals, COUNT_RECURSIVE)); // 8
```

## Perulangan dengan Array

Untuk *indexed array*, tentu kita bisa menggunakan perulangan `for`:

```php
$mammals = ['panda', 'whale', 'cat'];

$totalMammals = count($mammals);

for ($i = 0; $i < $totalMammals; $i++) {
    echo "$i - $mammals[$i]\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan seluruh elemen dalam *array* `$mammals`:

```shell
0 - panda
1 - whale
2 - cat
```

Namun bagaimana dengan *array* asosiatif yang *key*-nya bukan merupakan *integer* berurut? Kita bisa menggunakan perintah `foreach` untuk itu:

```php
$yoda = ['name' => 'Yoda', 'age' => 900];

foreach ($yoda as $key => $value) {
    echo "$key: $value\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
name: Yoda
age: 900
```

Apabila kita hanya membutuhkan porsi `$value`, kita tidak perlu menuliskan `$key`:

```php
$mammals = ['panda', 'whale', 'cat'];

foreach ($mammals as $value) {
    echo $value . "\n";
}
```

Nama *variable* yang digunakan pun tidak harus selalu `$key` dan `$value`. Kita bisa menggunakan nama apa saja:

```php
$mammals = ['panda', 'whale', 'cat'];

foreach ($mammals as $index => $mammal) {
    echo "$index - $mammal\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran yang serupa:

```shell
0 - panda
1 - whale
2 - cat
```

Untuk *array* multidimensi, kita bisa menggunakan `foreach` di dalam `foreach`:

```php
$animals = [
    'mammals' => ['panda', 'whale', 'cat'],
    'birds' => ['eagle', 'owl', 'penguins'],
];

foreach ($animals as $type => $animalArr) {
    echo "Animal Type: $type\n";

    foreach ($animalArr as $animal) {
        echo "- $animal\n";
    }

    echo "\n";
}
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
Animal Type: mammals
- panda
- whale
- cat

Animal Type: birds
- eagle
- owl
- penguins
```

## Menambahkan Elemen pada Array

Ada beberapa cara untuk menambahkan elemen baru pada sebuah *array*.

### Menggunakan Kurung Siku []

Untuk *indexed array*, salah satu cara yang paling umum adalah dengan menggunakan kurung siku kosong `[]`. Dengan cara seperti ini, elemen baru tersebut akan ditempatkan pada akhir *array*.

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

$jedis[] = 'Mundi';
$jedis[] = 'Plo Koon';

print_r($jedis);
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kenobi
//     [3] => Mundi
//     [4] => Plo Koon
// )
```

Untuk *array* asosiatif, kita dapat meng-*assign* pasangan *key* dan *value*-nya langsung. Cara ini juga berlaku untuk *indexed array*.

```php
$yoda = ['name' => 'Yoda', 'age' => 900];

$yoda['height_in_cm'] = 70;
$yoda['power_percentage'] = 93.5;

print_r($yoda);
// Array(
//     [name] => Yoda
//     [age] => 900
//     [height_in_cm] => 70
//     [power_percentage] => 93.5
// )

$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

$jedis[3] = 'Mundi';
$jedis[4] = 'Plo Koon';

print_r($jedis);
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kenobi
//     [3] => Mundi
//     [4] => Plo Koon
// )
```

### Menambahkan Elemen Baru di Akhir dengan array_push

Fungsi [`array_push`](https://www.php.net/manual/en/function.array-push.php) dapat kita gunakan untuk menambahkan satu atau beberapa elemen pada akhir suatu *array*.

```text
array_push(array &$array, mixed ...$values): int
```

Perhatikan contoh berikut:

```php
$mammals = ['panda', 'whale', 'cat'];

array_push($mammals, 'bear', 'lion');

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => whale
//     [2] => cat
//     [3] => bear
//     [4] => lion
// )
```

Dengan fungsi `array_push`, kita tidak bisa secara eksplisit menentukan *key* dari elemen baru. Meski tetap bisa digunakan pada *array* asosiatif, fungsi ini hanya cocok untuk *indexed array*.

```php
$yoda = ['name' => 'Yoda', 'age' => 900];

array_push($yoda, 'foo', 'bar');

print_r($yoda);
// Array(
//     [name] => Yoda
//     [age] => 900
//     [0] => foo
//     [1] => bar
// )
```

### Menambahkan Elemen Baru di Awal dengan array_unshift

Fungsi [`array_unshift`](https://www.php.net/manual/en/function.array-unshift.php) hampir sama dengan [`array_push`](#menambahkan-elemen-baru-di-akhir-dengan-array_push). Hanya saja dengan `array_unshift`, elemen akan ditambahkan pada bagian awal dari *array*.

```text
array_unshift(array &$array, mixed ...$values): int
```

Berikut contoh penggunaannya:

```php
$mammals = ['panda', 'whale', 'cat'];

array_unshift($mammals, 'bear', 'lion');

print_r($mammals);
// Array(
//     [0] => bear
//     [1] => lion
//     [2] => panda
//     [3] => whale
//     [4] => cat
// )
```

## Mengubah Elemen Array

### Mengubah Elemen Array dengan Menggunakan Key-nya

Cara paling mudah untuk mengubah elemen dari sebuah *array* adalah dengan menggunakan *key* dari elemen tersebut dan memberinya nilai yang baru.

```php
$mammals = ['panda', 'whale', 'cat'];

$mammals[1] = 'bear';

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => bear
//     [2] => cat
// )

$yoda = ['name' => 'Yoda', 'age' => 900];

$yoda['age'] = 923;

print_r($yoda);
// Array(
//     [name] => Yoda
//     [age] => 923
// )
```

### Mengganti Elemen Array dengan array_replace

Kita bisa juga menggunakan fungsi [`array_replace`](https://www.php.net/manual/en/function.array-replace.php) untuk mengganti elemen *array*:

```text
array_replace(array $array, array ...$replacements): array
```

* `$array`: *Array* yang ingin kita ganti elemennya.
* `$replacements`: Satu atau beberapa *array* yang berisi elemen pengganti. Elemennya akan mengganti elemen pada `$array` dengan *key* yang sama. Apabila ada beberapa *array* pengganti dengan *key* yang sama, *array* yang paling akhir yang digunakan.

```php
$mammals = ['panda', 'whale', 'cat'];

$mammals = array_replace($mammals, [1 => 'bear', 2 => 'penguin']);

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => bear
//     [2] => penguin
// )

$yoda = ['name' => 'Yoda', 'age' => 900];

$yoda = array_replace($yoda, ['age' => 923]);

print_r($yoda);
// Array(
//     [name] => Yoda
//     [age] => 923
// )
```

Apabila *array* pengganti memiliki *key* yang tidak tersedia pada `$array`, elemen tersebut akan ditambahkan pada *array* hasil kembalian:

```php
$yoda = ['name' => 'Yoda', 'age' => 900];

$yoda = array_replace($yoda, [
    'age' => 923,
    'height_in_cm' => 70,
    'power_percentage' => 93.5,
]);

print_r($yoda);
// Array(
//     [name] => Yoda
//     [age] => 923
//     [height_in_cm] => 70
//     [power_percentage] => 93.5
// )
```

### Mengubah Elemen Array dengan array_splice

Untuk mengubah satu atau beberapa elemen pada *indexed array*, kita juga bisa menggunakan fungsi [`array_splice`](https://www.php.net/manual/en/function.array-splice.php):

```text
array_splice(
    array &$array,
    int $offset,
    ?int $length = null,
    mixed $replacement = []
): array
```

* `$array`: *Array* yang akan kita ubah.
* `$offset`: Posisi awal dari elemen yang ingin kita ganti.
* `$length`: Parameter opsional untuk jumlah elemen *array* yang ingin kita ganti. Secara *default* akan sampai akhir dari *array*.
* `$replacement`: *Array* yang berisi elemen pengganti.

```php
$mammals = ['panda', 'whale', 'cat'];

$removedMammals = array_splice($mammals, 1, 2, ['bear', 'penguin']);

print_r($removedMammals);
// Array(
//     [0] => whale
//     [1] => cat
// )

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => bear
//     [2] => penguin
// )
```

Apabila `$replacement` tidak diberikan, elemen-elemen *array* tersebut akan dihapus:

```php
$mammals = ['panda', 'whale', 'cat'];

array_splice($mammals, 1, 2);

print_r($mammals);
// Array(
//     [0] => panda
// )
```

Apabila jumlah elemen pada *array* `$replacement` lebih banyak, kelebihan elemen tersebut akan ditambahkan pada `$array` (`$mammals` dalam kasus kita).

```php
$mammals = ['panda', 'whale', 'cat'];

array_splice($mammals, 1, 2, ['bear', 'penguin', 'lion']);

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => bear
//     [2] => penguin
//     [3] => lion
// )
```

## Menghapus Elemen Array

### Menggunakan Fungsi unset

Cara paling mudah untuk menghapus elemen dari sebuah *array* adalah dengan fungsi [`unset`](https://www.php.net/manual/en/function.unset.php):

```php
$mammals = ['panda', 'whale', 'cat'];

unset($mammals[1]);

print_r($mammals);
// Array(
//     [0] => panda
//     [2] => cat
// )

$yoda = ['name' => 'Yoda', 'age' => 900];

unset($yoda['age']);

print_r($yoda);
// Array(
//     [name] => Yoda
// )
```

### Menghapus Elemen Terakhir dari Array dengan array_pop

Untuk menghapus elemen paling akhir dari sebuah *array* kita dapat menggunakan fungsi [`array_pop`](https://www.php.net/manual/en/function.array-pop.php). Fungsi ini juga memiliki nilai kembalian berupa elemen terakhir yang dikeluarkan dari *array* tersebut.

```php
$mammals = ['panda', 'whale', 'cat'];

$lastMammal = array_pop($mammals);
var_dump($lastMammal); // cat

print_r($mammals);
// Array(
//     [0] => panda
//     [1] => whale
// )
```

### Menghapus Elemen Pertama dari Array dengan array_shift

Fungsi [`array_shift`](https://www.php.net/manual/en/function.array-shift.php) hampir sama dengan [`array_pop`](#menghapus-elemen-terakhir-dari-array-dengan-array_pop), hanya saja yang dihapus adalah elemen pertama dari sebuah *array*.

```php
$mammals = ['panda', 'whale', 'cat'];

$firstMammal = array_shift($mammals);
var_dump($firstMammal); // panda

print_r($mammals);
// Array(
//     [0] => whale
//     [1] => cat
// )
```

### Menghapus dengan array_splice

Seperti yang telah kita bahas sebelumnya, kita juga bisa menggunakan fungsi [`array_splice`](#mengubah-elemen-array-dengan-array_splice) untuk menghapus satu atau beberapa elemen pada sebuah *array*.

```php
$mammals = ['panda', 'whale', 'cat'];

array_splice($mammals, 1, 2);

print_r($mammals);
// Array(
//     [0] => panda
// )
```

## Menggabungkan Array

### Menggunakan Operator Union

Salah satu cara untuk menggabungkan *array* adalah dengan operator *union* (`+`). Ingat bahwa apabila ada *key* yang sama, nilai dari sisi kiri operator yang akan digunakan.

```php
$kowalski = ['type' => 'penguin', 'name' => 'kowalski', 'can_fly' => 'no'];

$birdFeatures = [
    'feathers' => true,
    'wings' => true,
    'can_fly' => 'not always',
];

print_r($kowalski + $birdFeatures);
// Array(
//     [type] => penguin
//     [name] => kowalski
//     [can_fly] => no
//     [feathers] => 1
//     [wings] => 1
// )
```

Dari contoh kode di atas, baik *array* `$kowalski` maupun `$birdFeatures` sama-sama memiliki elemen dengan *key* `can_fly`. Karena `$kowalski` berada di sisi kiri operator `+`, maka nilai `can_fly` dari `$kowalski`-lah yang digunakan.

Hal ini berlaku juga untuk *indexed array*:

```php
$jedis1 = ['Yoda', 'Mace Windu'];

$jedis2 = ['Kit Fisto', 'Mundi', 'Plo Koon'];

print_r($jedis1 + $jedis2);
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Plo Koon
// )
```

Hanya `Plo Koon` yang akan muncul pada hasil *union*. Hal ini terjadi karena *key* untuk `Kit Fisto (0)` dan `Mundi (1)` sudah ada pada *variable* `$jedis1`. Untuk mengatasi hal ini kita bisa secara eksplisit menentukan *key* dari `$jedis2`:

```php
$jedis1 = ['Yoda', 'Mace Windu'];

$jedis2 = [2 => 'Kit Fisto', 3 => 'Mundi', 4 => 'Plo Koon'];

print_r($jedis1 + $jedis2);
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kit Fisto
//     [3] => Mundi
//     [4] => Plo Koon
// )
```

### Menggabungkan Array dengan array_merge

Cara lain untuk menggabungkan dua *array* atau lebih adalah dengan menggunakan fungsi [`array_merge`](https://www.php.net/manual/en/function.array-merge.php). Untuk *array* asosiatif, apabila dua *array* memiliki *key* yang sama, nilai dari *array* yang kedualah yang akan digunakan.

```php
$kowalski = ['type' => 'penguin', 'name' => 'kowalski', 'can_fly' => 'no'];

$birdFeatures = [
    'feathers' => true,
    'wings' => true,
    'can_fly' => 'not always',
];

print_r(array_merge($birdFeatures, $kowalski));
// Array(
//     [feathers] => 1
//     [wings] => 1
//     [can_fly] => no
//     [type] => penguin
//     [name] => kowalski
// )
```

Sementara untuk *indexed array*, kita tidak perlu khawatir dengan nilai *key* yang sama. *Array* yang kedua akan ditempatkan pada akhir *array* yang pertama. *Key* dari hasil gabungannya akan direset.

```php
$jedis1 = ['Yoda', 'Mace Windu'];

$jedis2 = ['Kit Fisto', 'Mundi', 'Plo Koon'];

print_r(array_merge($jedis1, $jedis2));
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Kit Fisto
//     [3] => Mundi
//     [4] => Plo Koon
// )
```

### Menggabungkan Array dengan Spread Operator

Operator `...` yang kita gunakan pada [fungsi *variadic*](/posts/fungsi-php/#fungsi-variadic) juga bisa digunakan untuk memecah *array* di dalam *array* lainnya. Hasilnya sama seperti `array_merge`:

```php
$jedis1 = ['Yoda', 'Mace Windu'];

$jedis2 = ['Kit Fisto', 'Mundi'];

print_r([...$jedis1, 'Plo Koon', ...$jedis2]);
// Array(
//     [0] => Yoda
//     [1] => Mace Windu
//     [2] => Plo Koon
//     [3] => Kit Fisto
//     [4] => Mundi
// )
```

Sejak PHP 8.1 cara ini juga berlaku untuk *array* asosiatif:

```php
$defaults = ['color' => 'green', 'side' => 'light'];

print_r([...$defaults, 'color' => 'blue']);
// Array(
//     [color] => blue
//     [side] => light
// )
```

## Mencari Elemen dalam Array

Untuk mengecek apakah sebuah nilai ada di dalam *array*, gunakan fungsi [`in_array`](https://www.php.net/manual/en/function.in-array.php). Berikan `true` pada argumen ketiga agar tipe datanya ikut dibandingkan:

```php
$jedis = ['Yoda', 'Mace Windu', 'Kenobi'];

var_dump(in_array('Yoda', $jedis, true)); // true
var_dump(in_array('Vader', $jedis, true)); // false
```

Jika syarat pencariannya lebih rumit, PHP 8.4 menyediakan tiga fungsi yang menerima sebuah *callback*:

* [`array_find`](https://www.php.net/manual/en/function.array-find.php): mengembalikan elemen pertama yang memenuhi syarat, atau `null` jika tidak ada.
* [`array_any`](https://www.php.net/manual/en/function.array-any.php): `true` jika setidaknya ada satu elemen yang memenuhi syarat.
* [`array_all`](https://www.php.net/manual/en/function.array-all.php): `true` jika semua elemen memenuhi syarat.

```php
$ages = [19, 45, 900];

var_dump(array_find($ages, fn ($age) => $age > 40)); // 45
var_dump(array_any($ages, fn ($age) => $age > 800)); // true
var_dump(array_all($ages, fn ($age) => $age > 40)); // false
```

## Menggunakan array_map

Fungsi [`array_map`](https://www.php.net/manual/en/function.array-map.php) digunakan untuk menciptakan *array* baru berdasarkan argumen *callback* dan *array* yang diberikan:

```text
array_map(?callable $callback, array $array, array ...$arrays): array
```

* `$callback`: Fungsi *callback* yang akan dijalankan untuk setiap elemen *array*.
* `$array`: *Array* yang akan dijalankan pada fungsi `$callback`.
* `$arrays`: *Array* lainnya yang akan dijalankan pada fungsi `$callback`.

Setiap elemen *array* yang diberikan pada fungsi [`array_map`](https://www.php.net/manual/en/function.array-map.php) akan dijadikan argumen untuk menjalankan fungsi *callback*. Nilai kembalian fungsi *callback* inilah yang akan menjadi *array* baru.

Misalnya, kita mempunyai *array* `$numbers` yang berisi deretan angka. Apabila kita ingin menguadratkan setiap angka pada `$numbers`, tentu kita bisa melakukannya dengan bantuan `foreach` biasa:

```php
$numbers = [1, 2, 3, 4];
$squared = [];

foreach ($numbers as $number) {
    $squared[] = $number ** 2;
}

print_r($squared); // [1, 4, 9, 16]
```

Kita bisa juga menggunakan fungsi `array_map`. Karena *callback*-nya hanya berisi satu ekspresi, kita bisa menuliskannya sebagai [*arrow function*](/posts/closure-php/#arrow-function):

```php
$numbers = [1, 2, 3, 4];

$squared = array_map(fn ($number) => $number ** 2, $numbers);

print_r($squared); // [1, 4, 9, 16]
```

*Array* yang diberikan sebagai argumen pada `array_map` bisa lebih dari satu. Perhatikan contoh berikut, di mana kita menjumlahkan pasangan angka dengan indeks yang sama pada *array* `$numbers1` dan `$numbers2`:

```php
$numbers1 = [1, 2, 3, 4];
$numbers2 = [3, 5, 7, 9];

$additions = array_map(
    fn ($number1, $number2) => $number1 + $number2,
    $numbers1,
    $numbers2,
);

print_r($additions); // [4, 7, 10, 13]
```

## Menggunakan array_filter

Fungsi [`array_filter`](https://www.php.net/manual/en/function.array-filter.php) digunakan untuk menyaring elemen *array*:

```text
array_filter(array $array, ?callable $callback = null, int $mode = 0): array
```

* `$array`: *Array* yang ingin kita saring.
* `$callback`: Fungsi *callback* yang digunakan untuk menyaring. Kembalikan nilai `false` untuk membuang elemen *array* dan `true` untuk menjaganya. Apabila `$callback` tidak diberikan, elemen yang bernilai `false` setelah di-*casting* ke `boolean` akan dibuang.
* `$mode`: Menentukan argumen apa yang akan diberikan pada fungsi `$callback`. Secara *default* hanya *value* yang diberikan:
    * `ARRAY_FILTER_USE_KEY`: Berikan *key* saja pada fungsi `$callback`.
    * `ARRAY_FILTER_USE_BOTH`: Berikan *value* dan *key* pada fungsi `$callback`.

Misalnya kita ingin menyaring *array* `$numbers` untuk mendapatkan angka-angka ganjilnya saja:

```php
$numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

$oddNumbers = array_filter($numbers, fn ($number) => $number % 2 !== 0);

print_r($oddNumbers);
// Array(
//     [0] => 1
//     [2] => 3
//     [4] => 5
//     [6] => 7
//     [8] => 9
// )
```

Perhatikan bagaimana *key* dari *array* kembalian fungsi `array_filter` sama seperti sumbernya (`$numbers`). Apabila kita ingin mereset *key*-nya, kita bisa gunakan fungsi [`array_values`](https://www.php.net/manual/en/function.array-values.php):

```php
$numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

$oddNumbers = array_filter($numbers, fn ($number) => $number % 2 !== 0);

$oddNumbers = array_values($oddNumbers);

print_r($oddNumbers);
// Array(
//     [0] => 1
//     [1] => 3
//     [2] => 5
//     [3] => 7
//     [4] => 9
// )
```

Apabila kita tidak memberikan argumen `$callback`, elemen *array* yang bernilai `false` jika di-*casting* ke dalam *boolean* akan dibuang. Perhatikan contoh berikut:

```php
$items = [
    null,       // ❌
    false,      // ❌
    true,       // ✅
    0,          // ❌
    -7,         // ✅
    0.0,        // ❌
    0.12,       // ✅
    '0',        // ❌
    '99',       // ✅
    '',         // ❌
    'hello',    // ✅
    ' ',        // ✅
    [],         // ❌
    [false],    // ✅
];

$truthyItems = array_filter($items);

print_r($truthyItems);
// Array(
//     [2] => 1
//     [4] => -7
//     [6] => 0.12
//     [8] => 99
//     [10] => hello
//     [11] =>
//     [13] => Array(
//         [0] =>
//     )
// )
```

## Menggunakan array_reduce

Fungsi [`array_reduce`](https://www.php.net/manual/en/function.array-reduce.php) digunakan untuk menjalankan fungsi *callback* secara berulang pada setiap elemen *array* hingga menghasilkan satu nilai.

```text
array_reduce(array $array, callable $callback, mixed $initial = null): mixed
```

* `$array`: *Array* yang akan direduksi menjadi satu nilai.
* `$callback`: Fungsi *callback* yang akan dijalankan untuk setiap elemen `$array`. Fungsi *callback* akan menerima dua argumen:
    * `$carry`: Nilai kembalian dari iterasi sebelumnya.
    * `$item`: Elemen *array* yang tengah diproses.
* `$initial`: Nilai awal yang akan diberikan pada iterasi pertama sebagai parameter `$carry`.

Misal kita ingin menjumlahkan semua nilai pada *array* `$prices`:

```php
$prices = [100, 200, 250, 50];

$total = array_reduce($prices, fn ($carry, $price) => $carry + $price, 0);

var_dump($total); // 600
```

Tentu untuk masalah di atas, kita bisa dengan mudah menyelesaikannya dengan fungsi [`array_sum`](https://www.php.net/manual/en/function.array-sum.php):

```php
$prices = [100, 200, 250, 50];

$total = array_sum($prices);

var_dump($total); // 600
```

Namun bayangkan apabila *array* yang kita hadapi memiliki struktur yang kompleks. Misal kita ingin menghitung total pesanan seorang pelanggan, di mana data pesanannya disimpan dalam *array* multidimensi `$order`:

```php
$order = [
    [
        'product' => 'Burger',
        'quantity' => 2,
        'price' => 100,
    ],
    [
        'product' => 'Chicken Wings',
        'quantity' => 4,
        'price' => 25,
    ],
    [
        'product' => 'Apple Juice',
        'quantity' => 2,
        'price' => 10,
    ],
];

$total = array_reduce($order, function ($carry, $item) {
    $itemTotal = $item['quantity'] * $item['price'];

    return $carry + $itemTotal;
}, 0);

var_dump($total); // 320
```

## Rangkuman Array

Dari bagian ini kita bisa simpulkan beberapa poin berikut:

* Elemen *array* terdiri dari pasangan *key* dan *value*. *Key* berupa *integer* atau *string*.
* Gunakan `foreach` untuk mengakses setiap elemen *array*.
* Mengakses *key* yang tidak tersedia akan menghasilkan *warning*. Gunakan `isset`, `array_key_exists`, atau operator `??` untuk menghindarinya.
* Untuk menggabungkan *array*, gunakan `array_merge` atau operator `...`. Pada operator `+`, nilai dari sisi kiri yang dipertahankan.
* `array_map` mengubah setiap elemen, `array_filter` menyaringnya, dan `array_reduce` menghasilkan satu nilai dari seluruh elemen.

## Penutup

Sampai juga kita pada akhir tutorial. Kita telah banyak membahas topik seputar dasar-dasar pemrograman dalam PHP 8.5:

* Instalasi PHP.
* Cara menjalankan *file* PHP lewat *command line* juga melalui *web server*.
* Sintaksis dasar dalam PHP.
* Komentar, *variable*, serta konstanta dalam PHP.
* Ragam tipe-tipe data yang tersedia dalam PHP.
* Puluhan operator dalam PHP.
* Percabangan dengan `if...else`, `switch`, dan `match`.
* Perulangan dengan `while`, `do...while`, `for`, dan `foreach`.
* Fungsi, *closure*, hingga *pipe operator*.
* Bekerja dengan *string* dan *array*.

Jika kamu berhasil merampungkan materi sampai sejauh ini: kamu memang luar biasa! Pun begitu, masih banyak topik-topik penting lainnya yang tidak sempat dibahas di sini:

* [Pemrograman berbasis objek](https://www.php.net/manual/en/language.oop5.php) dalam PHP.
* Bekerja dengan *form* dan *database*.
* HTTP *request*, *cookies*, dan *session* dalam PHP.
* [*Composer*](https://getcomposer.org/) sebagai *dependency manager* untuk PHP.

Apakah untuk menjadi seorang *programmer* PHP kita harus menghafalkan semua *keyword*, kode, dan fungsi-fungsi yang ada pada materi di atas? **TIDAK!** *Keyword*, fungsi, dan kelas bawaan PHP sangatlah banyak. Hampir mustahil untuk menghafal semuanya.

Kita cukup pahami dan coba hafalkan dasar-dasarnya saja seperti: penulisan komentar, penulisan *variable*, jenis tipe data, operator yang tersedia, *syntax* percabangan, perulangan, dan fungsi. Sisanya? Kita bisa [*googling*](https://duckduckgo.com/), cari di [dokumentasi resmi](https://www.php.net/manual/en/), atau di [StackOverflow](https://stackoverflow.com/). Dengan seringnya menulis kode, *keyword* atau fungsi-fungsi tersebut akan kita hafal dengan sendirinya.

Yang paling penting dalam pemrograman adalah kerunutan logika—pola pikir kita dalam merumuskan dan menyelesaikan suatu masalah. Keterampilan untuk memecahkan suatu masalah menjadi langkah-langkah penyelesaian yang runut dan konkret, sangatlah krusial.

Hal yang tidak kalah penting lainnya adalah: Bahasa Inggris. Mayoritas artikel pemrograman atau bahkan dokumentasi PHP sendiri ditulis dalam Bahasa Inggris. Belum mahir berbahasa Inggris? Manfaatkan teknologi! Gunakan [Google Translate](https://translate.google.com/), belajar lewat YouTube atau aplikasi seperti [Duolingo](https://www.duolingo.com/).

Terakhir, perbanyaklah menulis kode! Karena ini merupakan cara yang paling efektif untuk mahir dalam suatu bahasa pemrograman.

Menemukan kesalahan pada tutorial ini? Silakan buka [*issue* di GitHub](https://github.com/risan/risanb.com/issues/new).
