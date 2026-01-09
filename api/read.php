<?php
// ini_set('display_errors', 1);
// error_reporting(E_ALL);

// header("Content-Type: application/json");
// include "db.php";

// $sql = "SELECT * FROM employees ORDER BY created_at DESC";
// $result = $conn->query($sql);

// if (!$result) {
//     echo json_encode([
//         "status" => false,
//         "message" => "Query gagal"
//     ]);
//     exit;
// }

// $data = [];
// while ($row = $result->fetch_assoc()) {
//     $data[] = $row;
// }

// echo json_encode([
//     "status" => true,
//     "data" => $data
// ]);
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
include "db.php";

// Pastikan SELECT * (Bintang) agar kolom 'photo' ikut terambil
$sql = "SELECT * FROM employees ORDER BY created_at DESC";
$result = $conn->query($sql);

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode([
    "status" => true,
    "data" => $data
]);
?>
