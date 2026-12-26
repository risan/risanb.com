---
languageCode: id
title: "Anonymous Function dan Closure dalam PHP"
date: 2018-04-27T10:09:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Pahami perbedaan anonymous function, lambda, dan closure dalam PHP. Juga arrow function serta pipe operator yang baru di PHP 8.5."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Banyak tutorial atau artikel pemrograman yang mencampuradukkan istilah *anonymous function*, lambda, dan *closure*. Meski berkaitan, tiga istilah ini merujuk pada konsep yang berbeda.

*Ini adalah bagian 9 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Anonymous Function

*Anonymous function* atau fungsi anonim adalah fungsi yang tidak memiliki nama. Perhatikan contoh berikut:

```php
function () {
    return '🍕🍕🍕';
};
```

Kode di atas adalah contoh *anonymous function*. Perhatikan bagaimana kita harus tetap menggunakan titik koma (`;`) pada akhir fungsi layaknya sebuah *statement* biasa. Apabila kode di atas dijalankan, kita tidak akan mendapatkan keluaran apa-apa. Kita bisa menyimpan *anonymous function* ke dalam sebuah *variable*, sehingga ia bisa kita gunakan:

```php
$getPizzas = function () {
    return '🍕🍕🍕';
};

echo $getPizzas();
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran berupa tiga emoji pizza:

```shell
🍕🍕🍕
```

## Anonymous Function dengan Argumen

Fungsi anonim juga dapat menerima argumen seperti fungsi biasa:

```php
$getPizzas = function (int $slices) {
    $pizzas = '';

    for ($i = 0; $i < $slices; $i++) {
        $pizzas .= '🍕';
    }

    return $pizzas . "\n";
};

echo $getPizzas(3);
echo $getPizzas(5);
```

Apabila kode di atas dijalankan, kita akan mendapatkan *output* seperti di bawah:

```shell
🍕🍕🍕
🍕🍕🍕🍕🍕
```

## Kegunaan Anonymous Function

Fungsi anonim dapat kita gunakan sebagai argumen untuk parameter fungsi yang menerima *callback*. Perhatikan contoh berikut:

```php
$numbers = [1, 2, 3];

$doubled = array_map(function ($number) {
    return $number * 2;
}, $numbers);

print_r($doubled);
```

Fungsi [`array_map`](/posts/array-php/#menggunakan-array_map) digunakan untuk membuat *array* baru dengan cara menjalankan fungsi pada argumen pertama untuk setiap elemen *array* pada argumen kedua (`$numbers`). Kita akan bahas lebih lanjut di bagian lainnya.

Apabila kode di atas dijalankan, kita akan mendapatkan *array* baru yang setiap elemennya merupakan kelipatan dua dari elemen `$numbers`:

```shell
Array
(
    [0] => 2
    [1] => 4
    [2] => 6
)
```

Pada contoh kode di atas, argumen pertama yang diberikan pada fungsi `array_map` merupakan *anonymous function*:

```php
function ($number) {
    return $number * 2;
}
```

Fungsi ini akan dieksekusi untuk setiap angka yang ada pada *array* `$numbers`. Nilai kembalian dari *anonymous function* inilah yang kemudian menjadi item bagi *array* yang baru.

## Arrow Function

Untuk fungsi anonim yang hanya berisi satu ekspresi, kita bisa menggunakan bentuk yang lebih ringkas: *arrow function*. Ia diawali dengan *keyword* `fn`, dan ekspresi setelah tanda `=>` otomatis menjadi nilai kembaliannya:

```php
$numbers = [1, 2, 3];

$doubled = array_map(fn ($number) => $number * 2, $numbers);

print_r($doubled); // [2, 4, 6]
```

Perhatikan bahwa kita tidak menuliskan kurung kurawal ataupun *keyword* `return`. *Arrow function* juga bisa memiliki deklarasi tipe data:

```php
$double = fn (int $number): int => $number * 2;

echo $double(21); // 42
```

## Lambda

Dalam ilmu komputer, lambda atau ekspresi lambda adalah saat fungsi digunakan sebagai data:

* Fungsi disimpan di dalam sebuah *variable* atau struktur data lainnya.
* Fungsi dijadikan argumen untuk fungsi lainnya.
* Fungsi menjadi nilai kembalian untuk fungsi lainnya.

Contoh sebuah fungsi yang di simpan dalam *variable*:

```php
$getPizzas = function () {
    return '🍕🍕🍕';
};
```

Contoh fungsi yang dijadikan argumen untuk fungsi lainnya:

```php
function eatFood($foodFunction)
{
    echo 'I eat ' . $foodFunction();
}

// Output: "I eat 🍕🍕🍕"
eatFood(function () {
    return '🍕🍕🍕';
});
```

![Function as an argument](function-as-an-argument.jpg)

Contoh fungsi yang dijadikan nilai kembalian untuk fungsi lainnya:

```php
function getPizzaFunction()
{
    return function () {
        return '🍕🍕🍕';
    };
}

// Output: "🍕🍕🍕"
echo getPizzaFunction()();
```

Bila mengacu pada terminologinya, ekspresi lambda tidak harus selalu menggunakan *anonymous function*. Dalam *JavaScript* misalnya, kita dapat menjadikan *named function* (fungsi dengan nama) sebagai argumen untuk fungsi lain:

```js
const numbers = [1, 2, 3];

const doubles = numbers.map(function timesTwo (number) {
    return number * 2;
});

console.log(doubles); // [2, 4, 6]
```

Dalam PHP, kita juga bisa memberikan *named function* sebagai argumen. Sejak PHP 8.1, tuliskan nama fungsinya dan ikuti dengan `(...)`. Cara penulisan ini dinamakan *first-class callable syntax*:

```php
$numbers = [1, 2, 3];

function timesTwo($number)
{
    return $number * 2;
}

$doubled = array_map(timesTwo(...), $numbers);

print_r($doubled);
```

Perhatikan bahwa `timesTwo(...)` tidak memanggil fungsinya, melainkan membuat sebuah *closure* dari fungsi tersebut. Pada kode lama kita akan sering menemukan nama fungsi dalam bentuk `string`: `array_map('timesTwo', $numbers)`. Hasilnya sama, namun dengan `timesTwo(...)` *text editor* lebih mudah menemukan salah ketik pada nama fungsinya.

## Closure

*Closure* adalah fungsi yang memiliki akses pada data-data yang ada di luar *scope*-nya. *Closure* dapat mengakses data yang ada di *scope* induk di mana ia dideklarasikan. Selain itu *closure* juga dapat menjaga nilai dari data-data yang ada di *scope* induknya; meski kemudian data-data tersebut diubah atau bahkan *scope* induknya tuntas dieksekusi.

Dalam PHP *closure* dapat diimplementasikan dengan menggunakan *anonymous function*. Bahkan setiap *anonymous function* sebetulnya akan otomatis menjadi *instance* dari kelas `Closure`!

```php
$getPizzas = function () {
    return '🍕🍕🍕';
};

var_dump($getPizzas instanceof Closure); // bool(true)
```

Kita dapat menggunakan *keyword* `use` untuk mengakses data yang ada di *scope* induk:

```php
$message = 'Help me Obi-Wan Kenobi.';

$printMessage = function () use ($message) {
    echo $message . "\n";
};

$printMessage();
```

Perhatikan bagaimana *anonymous function* di atas mengakses *variable* `$message` yang berada di luar *scope*-nya. Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
Help me Obi-Wan Kenobi.
```

> 🎨 **Panduan Penulisan Closure**
>
> Contoh penulisan *closure* di atas mengikuti panduan yang ada di [PER Coding Style](https://www.php-fig.org/per/coding-style/#7-closures). Perhatikan peletakan tanda kurung (`()`), *keyword* `use`, kurung kurawal (`{...}`), dan indentasi pada blok *closure*.

Fungsi anonim di atas juga akan menjaga nilai dari `$message` meski kemudian kita ubah nilainya.

```php
$message = 'Help me Obi-Wan Kenobi.';

$printMessage = function () use ($message) {
    echo $message . "\n";
};

$printMessage();

// Mengganti nilai $message
$message = 'Live long and prosper 🖖';
$printMessage();

// Menghapus nilai $message
unset($message);
$printMessage();
```

Apabila kode di atas dijalankan, kita akan mendapatkan nilai `$message` yang sama dari dalam *anonymous function*:

```shell
Help me Obi-Wan Kenobi.
Help me Obi-Wan Kenobi.
Help me Obi-Wan Kenobi.
```

*Closure* juga dapat menjaga data yang ada di *scope* induk meski *scope* induk tersebut selesai dieksekusi. Perhatikan contoh berikut:

```php
function getEatFunction($food)
{
    return function () use ($food) {
        echo "I eat $food\n";
    };
}

$eat = getEatFunction('🍕🍕🍕');

$eat(); // I eat 🍕🍕🍕
```

Pada contoh kode di atas, *anonymous function* mengakses `$food` yang merupakan parameter dari *scope* induknya. Saat fungsi `getEatFunction` selesai dieksekusi, *anonymous function* yang dikembalikan tetap memiliki akses pada nilai `$food` tersebut.

### Closure dengan Arrow Function

*Arrow function* dapat membaca *variable* di *scope* induknya tanpa *keyword* `use`:

```php
$discount = 0.1;

$applyDiscount = fn (float $price): float => $price - ($price * $discount);

echo $applyDiscount(200); // 180
```

Nilai yang digunakan adalah salinan dari `$discount`. Mengubah *variable* di dalam *arrow function* tidak akan memengaruhi nilainnya di luar.

## Pipe Operator

Sering kali kita harus menjalankan beberapa fungsi secara berurutan. Tanpa bantuan *variable* sementara, kodenya harus dibaca dari dalam ke luar:

```php
$title = '  Do or Do Not  ';

echo str_replace(' ', '-', strtolower(trim($title))); // do-or-do-not
```

PHP 8.5 memperkenalkan *pipe operator* (`|>`). Nilai di sisi kiri akan diberikan sebagai argumen untuk *callable* di sisi kanan, sehingga kodenya bisa dibaca dari atas ke bawah sesuai urutan eksekusinya:

```php
$title = '  Do or Do Not  ';

$slug = $title
    |> trim(...)
    |> strtolower(...)
    |> (fn (string $text): string => str_replace(' ', '-', $text));

echo $slug; // do-or-do-not
```

Ada dua hal yang perlu diperhatikan:

* *Callable* di sisi kanan hanya akan menerima satu argumen. Untuk fungsi yang membutuhkan lebih dari satu argumen seperti `str_replace`, bungkus dengan *arrow function*.
* *Arrow function* di dalam *pipe* harus diapit tanda kurung.

## Latihan Closure

Untuk latihan buat file *php* baru dengan nama `18_closure.php`. Lalu coba ketikkan dan pahami penggunaan *closure* di bawah ini:

```php
<?php

declare(strict_types=1);

$drink = '🥤';

$prepareFastFoodMealFor = function (string $customer) use ($drink) {
    echo "Prepare fast food meal for $customer.\n";
    echo "Food: 🍔🍟🍗\n";
    echo "Drink: $drink\n\n";
};

function prepareMealForGroups(Closure $prepareMealFor, array $customers)
{
    echo "GROUP ORDER\n";
    echo "===========\n";

    foreach ($customers as $customer) {
        $prepareMealFor($customer);
    }
}

$prepareFastFoodMealFor('Tiberius Kirk');

// Change the $drink variable won't affect the $drink value within the
// anonymous function ($prepareFastFoodMealFor).
$drink = '🍺';
$prepareFastFoodMealFor('Han Solo');

prepareMealForGroups($prepareFastFoodMealFor, ['Yoda', 'Mace Windu']);

// Pass the anonymous function inline.
prepareMealForGroups(function (string $customer) {
    echo "Prepare healthy meal for $customer.\n";
    echo "Food: 🥗🥦🥑\n";
    echo "Drink: 🍵\n\n";
}, ['Saru', 'Data']);
```

Apabila kode di atas dijalankan, kita akan mendapatkan keluaran seperti berikut:

```shell
Prepare fast food meal for Tiberius Kirk.
Food: 🍔🍟🍗
Drink: 🥤

Prepare fast food meal for Han Solo.
Food: 🍔🍟🍗
Drink: 🥤

GROUP ORDER
===========
Prepare fast food meal for Yoda.
Food: 🍔🍟🍗
Drink: 🥤

Prepare fast food meal for Mace Windu.
Food: 🍔🍟🍗
Drink: 🥤

GROUP ORDER
===========
Prepare healthy meal for Saru.
Food: 🥗🥦🥑
Drink: 🍵

Prepare healthy meal for Data.
Food: 🥗🥦🥑
Drink: 🍵
```

## Rangkuman Closure

Dari subbab ini, kita dapat rangkum poin-poin berikut:

* *Anonymous function*, lambda, dan *closure* merupakan istilah yang saling berkaitan, pun begitu ketiganya merujuk pada tiga konsep yang berbeda.
* *Anonymous function* adalah fungsi yang tidak memiliki nama, ia bisa di-*assign* kepada sebuah *variable* atau dijadikan argumen untuk sebuah fungsi.
* *Arrow function* (`fn`) adalah bentuk ringkas *anonymous function* yang hanya berisi satu ekspresi. Ia bisa membaca *variable* di *scope* induknya tanpa `use`.
* Layaknya *named function*, *anonymous function* bisa juga menerima argumen.
* Lambda atau ekspresi lambda adalah saat fungsi digunakan sebagai data: disimpan dalam *variable*, dijadikan argumen untuk fungsi lain, atau dijadikan nilai kembalian suatu fungsi.
* Dalam PHP, ekspresi lambda bisa berupa *anonymous function*, *arrow function*, atau fungsi biasa dengan *first-class callable syntax*: `timesTwo(...)`.
* *Closure* adalah fungsi yang dapat mengakses data-data pada *scope* induk di mana ia dideklarasikan.
* *Closure* dapat menjaga nilai data dari *scope* induknya meski kemudian data tersebut diubah atau bahkan *scope* induknya telah tuntas dieksekusi.
* Setiap *anonymous function* dalam PHP merupakan *instance* dari kelas `Closure`.
* *Pipe operator* (`|>`) memberikan nilai di sisi kiri sebagai argumen untuk *callable* di sisi kanan.
