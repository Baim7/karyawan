<?php
// Panggil koneksi database
include "api/db.php";

$username = "admin";
$passwordBaru = "admin123";

// Enkripsi password dengan benar menggunakan server kamu sendiri
$passwordHash = password_hash($passwordBaru, PASSWORD_DEFAULT);

// 1. Cek apakah user 'admin' sudah ada?
$cek = $conn->query("SELECT * FROM users WHERE username = '$username'");

if ($cek->num_rows > 0) {
    // A. Jika ada -> UPDATE passwordnya
    $sql = "UPDATE users SET password = '$passwordHash' WHERE username = '$username'";
    $action = "di-update";
} else {
    // B. Jika belum ada -> BUAT BARU
    $sql = "INSERT INTO users (username, password) VALUES ('$username', '$passwordHash')";
    $action = "dibuat";
}

if ($conn->query($sql)) {
    echo "<h1>SUKSES! ✅</h1>";
    echo "Akun <b>$username</b> berhasil $action.<br>";
    echo "Password sekarang adalah: <b>$passwordBaru</b><br><br>";
    echo "<a href='login.html'>Klik disini untuk Login</a>";
} else {
    echo "<h1>GAGAL ❌</h1>";
    echo "Error: " . $conn->error;
}
?>