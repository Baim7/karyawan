<?php
// Tampilkan semua error PHP (Hanya untuk debugging)
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Cek apakah file db.php benar-benar ada
if (!file_exists("db.php")) {
    echo json_encode(["status" => false, "message" => "File db.php tidak ditemukan di folder api/"]);
    exit;
}

include "db.php";

// Cek koneksi database
if ($conn->connect_error) {
    echo json_encode(["status" => false, "message" => "Koneksi DB Gagal: " . $conn->connect_error]);
    exit;
}

// Query Filter: Hanya ambil yang jabatannya 'Head Office'
$sql = "SELECT name, position, photo, division FROM employees WHERE position = 'Head Office' ORDER BY division ASC";
$result = $conn->query($sql);

if (!$result) {
    echo json_encode(["status" => false, "message" => "Error Query SQL: " . $conn->error]);
    exit;
}

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// Pastikan output selalu JSON valid
echo json_encode(["status" => true, "data" => $data]);
?>