---
languageCode: id
title: "Cara Menginstal dan Menjalankan PHP"
date: 2018-04-27T10:01:00+02:00
lastmod: 2026-12-26T10:00:00+07:00
description: "Tulis Hello World pertamamu, instal PHP 8.5 di macOS, Ubuntu, atau Windows, lalu jalankan file PHP lewat terminal dan web server."
categories: [tutorial]
tags: [php]
images: [/img/php.png]
---
Pada bagian pertama ini kita akan menjalankan kode PHP untuk pertama kalinya, menginstal PHP dan *text editor* di komputer, lalu menyimpan kode PHP di dalam *file*. Kamu tidak memerlukan pengalaman pemrograman apa pun.

*Ini adalah bagian 1 dari 12 dalam seri [Tutorial PHP untuk Pemula](/posts/tutorial-php-untuk-pemula/). Semua contoh kode diuji dengan PHP 8.5.*

## Hello World

![Hello World](hello-world-meme.jpg)

Langkah pertama, mari kita membuat program "Hello World" dalam PHP. Buka alamat website berikut: [3v4l.org](https://3v4l.org/). Situs ini memungkinkan kita untuk menulis dan menjalankan program PHP secara *online* (daring), tanpa menginstal apa pun.

Hapus isi kotak kode yang ada di sana, lalu ketikkan kode PHP berikut:

```php
<?php

echo 'Hello World!';
```

Jalankan kode tersebut dengan mengklik tombol `eval();`. *Output* (keluaran) dari program akan muncul di bawahnya. Jika berhasil, kita akan mendapatkan *output* teks berupa `Hello World!`. Baris `<?php` adalah tag pembuka, kita akan membahasnya di [bawah](#php-tags).

`echo` merupakan *keyword* dalam PHP untuk mencetak *string*. *String* adalah serangkaian karakter—dapat berupa huruf, angka, juga simbol. Dalam PHP, *string* harus diapit oleh tanda kutip tunggal (`'`) ataupun kutip ganda (`"`). Perbedaan keduanya akan dibahas lebih lanjut pada [bagian selanjutnya](/posts/variable-dan-konstanta-php/#kutip-tunggal-vs-kutip-ganda). Penggunaan *string* tanpa kutip akan membuahkan *error*.

```php
// Contoh string dengan kutip tunggal.
echo 'Aku string dengan kutip tunggal!';

// Contoh string dengan kutip ganda.
echo "Aku string dengan kutip ganda!";

// Tanpa kutip akan menghasilkan syntax error.
echo Aku pasti error;
```

> ⚠️ **Jangan lupa titik koma!**
>
> PHP mengharuskan setiap *statement* (baris instruksi) diakhiri dengan titik koma (`;`). Tanpa titik koma, program "Hello World" yang kita buat akan menghasilkan *syntax error*.

```php
// Tanpa diakhiri titik koma.
echo 'Hello World!'
```

Pesan kesalahan yang didapat:

```text
Parse error: syntax error, unexpected end of file, expecting "," or ";"
```

## Menginstal PHP

Sebelum mempelajari PHP lebih lanjut, mari kita menginstal PHP di komputer. Tutorial ini menggunakan PHP 8.5.

![You are still using PHP 5](php-5-meme.jpg)

### Menginstal PHP di macOS

Dulu macOS menyertakan PHP di dalam sistem operasinya. Sejak macOS 12 (Monterey), PHP tidak lagi disertakan sehingga kita harus menginstalnya sendiri.

#### Menginstal Homebrew

Salah satu cara yang paling mudah untuk menginstal PHP di macOS adalah dengan menggunakan [Homebrew](https://brew.sh/). Homebrew ini merupakan *package manager* untuk macOS—layaknya dpkg pada Debian atau RPM pada Red Hat.

Buka aplikasi **Terminal**, lalu jalankan perintah berikut untuk menginstal Homebrew:

```shell
$ /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Bila **Command Line Tools** dari Apple belum terpasang, perintah di atas akan ikut menginstalnya.

Setelah sukses menginstal Homebrew, kita bisa menggunakan perintah-perintah berikut:

```shell
# Untuk mengecek masalah pada instalasi Homebrew.
$ brew doctor

# Mencetak bantuan Homebrew.
$ brew help

# Memperbarui instalasi Homebrew dan daftar formulanya.
$ brew update
```

Sementara untuk mengorganisir formula (istilah *package* dalam Homebrew), kita bisa menjalankan perintah-perintah berikut:

```shell
# Untuk mencari formula.
$ brew search <teks pencarian>

# Untuk menginstal formula.
$ brew install <nama formula>

# Untuk menghapus instalasi formula.
$ brew uninstall <nama formula>

# Untuk memperbarui formula.
$ brew upgrade <nama formula>

# Memperbarui semua formula yang sudah terpasang.
$ brew upgrade

# Mencetak semua formula yang sudah terpasang.
$ brew list
```

#### Memperbarui Homebrew

Untuk kamu yang sudah menginstal Homebrew sebelumnya, jangan lupa untuk menjalankan perintah berikut untuk memperbarui instalasi Homebrew beserta daftar formulanya:

```shell
$ brew update
```

#### Menginstal PHP dengan Homebrew

Jalankan perintah berikut di terminal untuk menginstal PHP versi 8.5:

```shell
$ brew install php@8.5
$ brew link --force --overwrite php@8.5
```

Perintah yang kedua membuat `php` di terminal merujuk pada PHP 8.5. Setelah instalasi tuntas, buka tab terminal yang baru. Jalankan perintah berikut untuk memverifikasi versi PHP yang terpasang:

```shell
$ php -v
```

Kita akan mendapatkan keluaran yang kurang lebih seperti berikut:

```shell
PHP 8.5.14 (cli) (built: Dec 17 2026 14:49:30) (NTS)
Copyright (c) The PHP Group
Zend Engine v4.5.14, Copyright (c) Zend Technologies
    with Zend OPcache v8.5.14, Copyright (c), by Zend Technologies
```

> 💡 Formula `php` tanpa nomor versi selalu menginstal versi PHP yang paling baru. Saat tutorial ini diperbarui, versi terbarunya adalah PHP 8.6.

### Menginstal PHP di Ubuntu

Instalasi PHP pada Ubuntu dan distro Linux lainnya sangatlah mudah. *Package* PHP umumnya sudah tersedia pada *repository* bawaan.

Ubuntu 26.04 LTS sudah menyediakan PHP 8.5. Buka terminal dan jalankan perintah berikut:

```shell
$ sudo apt update
$ sudo apt install php8.5-cli php8.5-mbstring
```

*Package* `php8.5-cli` berisi PHP untuk *command line*. Sementara `php8.5-mbstring` berisi [fungsi-fungsi *string* untuk karakter *multibyte*](/posts/fungsi-string-php/#mengubah-string-ke-huruf-kecil-atau-besar) yang akan kita gunakan nanti.

Versi PHP yang tersedia pada Ubuntu 24.04 dan 22.04 lebih lama. Untuk mendapatkan PHP 8.5, tambahkan dulu PPA (Personal Package Archive) dari `ondrej/php`, lalu jalankan kembali kedua perintah di atas:

```shell
$ sudo add-apt-repository ppa:ondrej/php
```

Untuk memverifikasi versi PHP yang terpasang, jalankan perintah berikut di terminal:

```shell
$ php -v
```

### Menginstal PHP di Windows

Cara paling mudah untuk menginstal PHP di Windows adalah dengan `winget`, *package manager* bawaan Windows. Buka aplikasi **Terminal** atau **PowerShell** dan jalankan perintah berikut:

```shell
$ winget install PHP.PHP.8.5
```

Tutup lalu buka kembali terminalnya, kemudian jalankan `php -v` untuk memverifikasi versi PHP yang terpasang. Cara lainnya bisa dilihat di [halaman unduhan resmi PHP](https://www.php.net/downloads.php?os=windows).

Pada PHP untuk Windows, ekstensi `mbstring` belum aktif. Kita membutuhkannya untuk [fungsi-fungsi *string* dengan karakter *multibyte*](/posts/fungsi-string-php/#menghitung-jumlah-karakter-dalam-string) nanti. Berikut cara mengaktifkannya:

1. Jalankan `php -r "echo dirname(PHP_BINARY);"` untuk mengetahui lokasi folder PHP.
2. Di dalam folder tersebut, salin *file* `php.ini-development` dan beri nama `php.ini`.
3. Buka `php.ini` dengan *text editor*. Hapus titik koma di awal baris `;extension_dir = "ext"` dan `;extension=mbstring`.
4. Jalankan `php -m` dan pastikan `mbstring` ada di dalam daftarnya.

Ada juga sejumlah *bundle* aplikasi yang menyertakan paket komplit mulai dari PHP, web *server*, hingga *database*. Berikut beberapa pilihan populer:

#### XAMPP

[XAMPP](https://www.apachefriends.org/) merupakan salah satu *bundle* aplikasi yang populer untuk bekerja dengan PHP di Windows. Selain PHP, dalam *bundle*-nya ia turut menyertakan Apache sebagai web *server* dan MariaDB (*fork* dari MySQL yang dikembangkan komunitas) untuk *database*-nya. XAMPP juga menyertakan phpMyAdmin untuk mempermudah kerja dengan *database*. Saat mengunduh, pilih versi yang menyertakan PHP 8.5.

#### Laragon

[Laragon](https://laragon.org/) menawarkan lebih banyak fitur. Untuk web *server*, Laragon mendukung Apache dan Nginx. Untuk *database*-nya, ada MySQL dan PostgreSQL. Laragon gratis untuk penggunaan non-komersial, sedangkan penggunaan komersial membutuhkan lisensi berbayar. Dengan Laragon kita juga dapat dengan mudah membuat proyek berbasis WordPress, Symfony, atau Laravel. Fitur lainnya yang menggiurkan adalah kemampuannya untuk membuat *virtual host* secara otomatis.

Cek [dokumentasi resmi Laragon](https://laragon.org/docs/install) untuk mempelajari cara menginstal dan ragam fitur yang ditawarkan.

#### Aplikasi Alternatif Lainnya

Selain dua *bundle* aplikasi di atas, masih banyak alternatif lainnya yang bisa kamu coba:

- [Laravel Herd](https://herd.laravel.com/) - PHP dan Nginx untuk macOS dan Windows, cocok jika kelak kamu ingin belajar Laravel.
- [MAMP](https://www.mamp.info/) - *bundle* aplikasi PHP, Apache, Nginx, dan MySQL.
- [WampServer](https://wampserver.aviatechno.net/) - *bundle* aplikasi PHP, Apache, dan MySQL.

## Memilih Text Editor

![Menggunakan Vim sebagai text editor?](vim-tweet.png)

Yang kita butuhkan selanjutnya adalah *text editor* (editor teks) yang mumpuni. Ada banyak pilihan *text editor* di luar sana. Berikut adalah dua *text editor* yang cocok untuk pemula:

### Sublime Text

[Sublime Text](https://www.sublimetext.com/) merupakan salah satu *text editor* yang populer. Ia tersohor karena ringan dan cepat, bahkan saat membuka *file* dengan ukuran yang sangat besar. Meski tak sepenuhnya gratis, kita bisa mencobanya tanpa batas waktu.

### Visual Studio Code

[Visual Studio Code](https://code.visualstudio.com/) atau VS Code merupakan *text editor* dari Microsoft dan termasuk yang paling banyak digunakan saat ini. VS Code menawarkan fitur yang mutakhir untuk sebuah *text editor*: *auto-completion* dengan *IntelliSense*, *debugger*, integrasi Git, serta *built-in* terminal.

Dukungan komunitasnya juga sangat besar. Pengembangan *text editor*-nya sangat aktif serta banyak *extension* yang tersedia untuk mempermudah pekerjaan *coding* sehari-hari.

## Hello Again, World

Pada bagian sebelumnya, kita telah berhasil menjalankan kode PHP di situs [3v4l.org](https://3v4l.org/). Dengan PHP yang sudah terpasang, mari kita belajar menjalankan kode PHP di komputer kita sendiri.

### PHP Interactive Shell

PHP memiliki *interactive shell* di mana kita bisa memasukkan kode yang akan langsung dieksekusi dan ditampilkan hasilnya di dalam *shell* itu sendiri. *Shell* seperti ini biasa disebut REPL, akronim dari: Read–Eval–Print Loop. Banyak bahasa pemrograman lain yang juga menyediakannya.

Untuk menjalankan *interactive shell* dari PHP, buka terminal dan jalankan perintah berikut:

```shell
$ php -a
```

Jika perintah di atas berhasil, kita akan mendapati kursor berada di sebelah kanan teks `php >`. Tanda `php >` ini berarti `shell` siap untuk menerima masukan kode.

```shell
$ php -a
Interactive shell

php >
```

> 📘 **Tidak berhasil di Windows?**
>
> Bila perintah di atas tidak berjalan di Windows, ada kemungkinan lokasi dari aplikasi PHP yang terpasang tidak terdaftar di *environment variables*. Sila baca tulisan dari web Petani Kode berikut: [Cara Menjalankan PHP Melalui CMD](https://www.petanikode.com/php-cmd/).

Ketikkan kode "Hello World" yang kita buat sebelumnya. Namun kali ini ganti teksnya dengan `Hello again, World!`. Tekan `enter` untuk menjalankan kode. Jika berhasil kita akan mendapati teks tersebut tercetak di layar terminal:

```shell
php > echo 'Hello again, World!';
Hello again, World!
```

> 👍🏻 **Tab completion pada interactive shell**
>
> Jika hanya ada satu kemungkinan untuk *auto-completion*, menekan tombol *tab* satu kali akan otomatis melengkapi kode kita. Jika ada beberapa kemungkinan, tekan tombol `tab` dua kali untuk mencetak semua kemungkinan *auto-completion*.

### Menyimpan Kode PHP dalam File

Sekarang kita belajar menyimpan kode PHP di dalam *file*. Buka *text editor* yang telah kita pasang. Dengan *text editor*, buatlah sebuah *file* baru dan ketikkan kode PHP berikut:

```php
<?php
// 01_hello.php

echo 'Hello again, World!';

?>
```

Simpan *file* tersebut di lokasi yang mudah dicari; misalnya dalam direktori `belajar-php` di `Documents`. Beri nama *file* tersebut: `01_hello.php`. Pastikan *file* tersimpan dengan ekstensi `.php`.

#### PHP Tags

Berbeda saat di dalam *interactive shell*, kode PHP dalam sebuah file harus diapit di antara tag pembuka `<?php` dan tag penutup `?>`. Ini karena di dalam PHP, kita diperbolehkan untuk menyisipkan jenis dokumen lain; dokumen HTML misalnya. Tag pembuka dan penutup ini akan memberitahu *parser* di mana kode PHP dimulai dan berakhir.

```php
<?php

echo 'Hello from PHP 🐘';

?>

<h1>Hello from HTML 👋</h1>

<?php

echo 'Hello again from PHP 🐘';

?>
```

Bila kode PHP di antara kedua tag hanya terdiri dari satu baris *statement*, kita bisa menempatkan tag pembuka dan penutup di baris yang sama seperti ini:

```php
<?php echo 'Hello from PHP 🐘'; ?>

<h1>Hello from HTML 👋</h1>

<?php echo 'Hello again from PHP 🐘'; ?>
```

> 📘 Baca lebih lanjut di dokumentasi: [PHP Tags](https://www.php.net/manual/en/language.basic-syntax.phptags.php).

> ⚠️ **Mencampurkan kode PHP dan HTML adalah praktik yang buruk**
>
> Seperti contoh di atas, mencampurkan kode PHP dan HTML dianggap praktik yang tidak baik. Ia bisa menjadi indikasi kurangnya [*separation of concerns*](https://en.wikipedia.org/wiki/Separation_of_concerns). Serta merupakan salah satu celah keamanan yang bisa dieksploitasi—misalnya saat meng-`echo` data masukan dari pengguna lantas kita lalai men-*sanitize* input & tidak meng-*escape* output.
>
> Untuk saat ini, kita kesampingkan dulu. Karena topik ini relatif lebih sulit untuk pemula.

#### Lupakan Tag Penutup

Jika file tersebut hanya ada kode PHP di dalamnya, kita tidak perlu menuliskan tag penutup `?>`. Dan umumnya, ini yang dipraktikkan sejumlah *developer* PHP. Mari kita hilangkan tag penutup dari file `01_hello.php` kita:

```php
<?php
// 01_hello.php

echo 'Hello again, World!';
```

Jangan lupa simpan perubahan di atas. Tugas kita sekarang adalah menjalankan file PHP tersebut!

![Hey, don't even worry about it](dont-worry-about-it.gif)

> 💡 **Tag pembuka tidak akan disertakan pada contoh kode**
>
> Pada contoh-contoh kode berikutnya, kita sengaja tidak akan menyertakan tag pembuka `<?php` agar lebih ringkas. Jadi jika kamu menyalin contoh kode, jangan lupa untuk menambahkan tag pembuka.

### Menjalankan file PHP dengan Command Line

Salah satu cara untuk menjalankan file PHP adalah dengan melalui *command line* atau terminal. Buka terminal dan masuk ke dalam direktori tempat kamu menyimpan file `01_hello.php`.

```shell
$ cd ~/Documents/belajar-php
```

`cd` (akronim dari *change directory*) adalah perintah untuk mengubah lokasi dari direktori kerja pada terminal. Arahkan pada direktori tempat kita menyimpan file `01_hello.php`. Penulis menggunakan sistem operasi macOS dan menyimpan file PHP tersebut di dalam direktori `belajar-php` pada `Documents`. Jika kamu menggunakan Windows dan menyimpannya pada `My Documents`, secara `default` lokasi `My Documents` berada di:

```shell
$ cd C:\Users\<nama user>\Documents\belajar-php
```

Setelah berada di dalam direktori `belajar-php`, ketikkan perintah berikut di terminal untuk menjalankan file `01_hello.php`:

```shell
$ php 01_hello.php
```

Jika berhasil, kita akan mendapatkan teks `Hello again, World!` tercetak di layar. Sebenarnya kita juga bisa menggunakan *absolute path* tanpa harus `cd` ke direktori `belajar-php`:

```shell
$ php ~/Documents/belajar-php/01_hello.php
```

> 📘 Baca lebih lanjut di dokumentasi: [Executing PHP files](https://www.php.net/manual/en/features.commandline.usage.php).

### Menjalankan file PHP dengan Web Server

Cara kedua untuk menjalankan file PHP adalah dengan web server. Cara inilah yang paling umum digunakan.

![Diagram client-server](05-client-server-diagram.png)

Bila disederhanakan, alurnya seperti ini:

1. *Client* memasukkan alamat dari sebuah web pada peramban atau *browser*. Lalu *browser* mengirimkan *request* untuk sebuah laman web atau dokumen ini ke *server*.
2. *Request* dari *client* diterima web *server*. Apabila dokumen yang diminta berupa file statis (seperti file HTML, gambar, CSS, atau Javascript), umumnya web *server* dapat melayani permintaan dokumen tersebut secara langsung. Web *server* kemudian akan mengirimkan respon kepada *client* berupa dokumen yang diminta.
3. Namun bila dokumen yang diminta tersebut adalah file PHP, web *server* akan meneruskan file tersebut ke PHP *interpreter* untuk diproses terlebih dahulu.
4. Hasil keluaran dari file PHP inilah yang kemudian akan dikirimkan ke *client* oleh web *server*. Keluarannya dapat berupa teks, laman HTML, XML, JSON, hingga dokumen berupa PDF atau JPEG.

Ada banyak pilihan web *server* yang bisa kita gunakan. Sejak versi 5.4, PHP sendiri sudah menyertakan web *server* bawaan yang siap digunakan untuk kepentingan *development*. Untuk mempermudah, dalam tutorial ini kita cukup menggunakan web *server* bawaan PHP.

> ⚠️ **Web server bawaan PHP bukan untuk production!**
>
> Web *server* bawaan PHP ini berjalan dalam *single-threaded process* sehingga hanya mampu mengolah satu *request* dalam satu waktu. Web *server* bawaan ini hanya diperuntukkan untuk kepentingan *development*. Untuk *production* gunakanlah web *server* yang performanya sudah teruji seperti Nginx atau Apache.

Buka kembali terminal, dan arahkan lokasi dari direktori kerja ke direktori tempat kita menyimpan file `01_hello.php`:

```shell
$ cd ~/Documents/belajar-php
```

Kemudian ketikkan perintah berikut untuk menjalankan web server bawaan PHP:

```shell
$ php -S localhost:8000
```

Bila berhasil, web server akan berjalan pada alamat `localhost` dan *port* `8000`. Keluaran seperti berikut akan tercetak pada layar terminal:

```shell
[Sat Dec 26 10:00:00 2026] PHP 8.5.14 Development Server (http://localhost:8000) started
```

Untuk menghentikan web server ini, tekan `Ctrl` + `C`.

Buka *browser* dan masukkan alamat [localhost:8000/01_hello.php](http://localhost:8000/01_hello.php). Kita akan mendapati teks `Hello again, World!` tercetak pada layar *browser*.

![Tampilan pada browser](06-hello-again-world.png)

> 📘 Baca lebih lanjut di dokumentasi: [Built-in web server](https://www.php.net/manual/en/features.commandline.webserver.php).

Dengan `echo`, kita juga bisa mencetak tag HTML. Ubah *file* `01_hello.php` seperti kode berikut dan coba jalankan kembali di *browser*. Teks `Hello again, World!` akan tercetak besar sekarang.

```php
<?php
// 01_hello.php

echo '<h1>Hello again, World!</h1>';
```

Dalam jaringan komputer, `localhost` berarti "komputer ini"—komputer yang tengah kita pakai. Secara *default*, `localhost` akan di-*resolve* ke dalam IP `127.0.0.1`. Dalam skema ini komputer kita menjadi *client* sekaligus *server*-nya.

Nomor `port` yang digunakan pun tidak harus `8000`, bisa `3000`, `4000` atau `9000`. Selama nomor *port* yang digunakan `>= 1024` dan tidak sedang digunakan oleh aplikasi lain.

> 💡 **Default Port untuk HTTP & HTTPS**
>
> Mungkin kamu bertanya-tanya: mengapa saat membuka laman facebook, kita tidak perlu mencantumkan nomor *port*? Cukup: `https://www.facebook.com`. Mengapa kita perlu mencantumkan nomor *port* pada contoh di atas?
>
> Ini karena web server Facebook dan situs-situs lainya menggunakan *port default* yang disediakan untuk HTTP & HTTPS. HTTP merupakan protokol yang menjadi fondasi komunikasi data pada jaringan internet. Layanan HTTP ini menggunakan *port* 80 sementara HTTPS menggunakan *port* 443.
>
> Apabila web server kita menggunakan *port* di luar `80` atau `443`, maka kita perlu mencantumkan nomor *port* yang digunakan; seperti pada contoh di atas: `localhost:8000`. Kamu bisa saja mengakses Facebook dengan mencantumkan *port*-nya: [`www.facebook.com:443`](https://www.facebook.com:443).

🎉 Selamat kamu telah berhasil menjalankan file PHP dengan web server!

![Congratulations](congratulations.gif)

### Latihan Membuat File PHP

Untuk latihan, buatlah *file* baru dengan nama `02_hello_php_html.php`. Ketikkan kode berikut:

```php
<?php echo 'Hello from PHP 🐘'; ?>

<h1>Hello from HTML 👋</h1>

<?php

echo '<h1>Hello from PHP again 🐘</h1>';
echo '<img src="https://images.unsplash.com/photo-1519354754184-e1d9c46182c0?w=500&q=80">';
```

Perhatikan kembali bagaimana kita menyisipkan dokumen HTML ke dalam file PHP. Juga cermati *tag* penutup php yang tidak disertakan di bagian akhir *file*.

Jangan lupa simpan *file* `02_hello_php_html.php` di atas dan coba jalankan pada *browser*, kita akan mendapatkan tampilan yang kurang lebih seperti berikut:

![Output latihan 1](07-exercise-1.png)

### Rangkuman Membuat File PHP

Dari subbab ini kita bisa menyimpulkan beberapa poin:

1. Kita bisa mencampurkan *file* PHP dengan dokumen lain (HTML misalnya).
2. Mencampurkan *file* PHP dengan dokumen HTML dianggap sebagai praktik yang buruk.
3. File PHP tidak butuh tag penutup (`?>`), kecuali kita ingin menyisipkan dokumen lain setelahnya.
4. Kita bisa mencetak tag HTML dalam kode PHP.
5. *Server* bawaan PHP hanya untuk kepentingan pengembangan, jangan gunakan untuk *production*!
