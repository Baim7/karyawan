<?php
header("Content-Type: application/json");
include "db.php";

// Ambil data JSON dari fetch
$data = json_decode(file_get_contents("php://input"), true);

// Validasi data
if (empty($data['id'])) {
    echo json_encode([
        "status" => false,
        "message" => "ID karyawan tidak ditemukan"
    ]);
    exit;
}

$id = (int) $data['id'];

// Query Delete
$sql = "DELETE FROM employees WHERE id = $id";

if ($conn->query($sql)) {
    echo json_encode([
        "status" => true,
        "message" => "Data karyawan berhasil dihapus"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal menghapus data"
    ]);
}
?>