<?php
$host = "localhost";
$user = "root";
$pass = "";           // default XAMPP kosong
$db   = "db_karyawan";

$conn = new mysqli($host, $user, $pass, $db);

// cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}
?>
