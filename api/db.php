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

// Handle Foto di PHP
// $photoPath = "assets/default-user.jpg";

// if (!empty($_FILES['photo']['name'])) {
//     $ext = pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION);
//     $photoName = uniqid() . "." . $ext;
//     $photoPath = "uploads/" . $photoName;

//     move_uploaded_file($_FILES['photo']['tmp_name'], "../" . $photoPath);
// }

?>
