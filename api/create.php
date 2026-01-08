<?php
header("Content-Type: application/json");
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

// Validasi data
if(
    empty($data['employee_id']) ||
    empty($data['name']) ||
    empty($data['division'])
) {
    echo json_encode([
        "status" => false,
        "message" => "Data tidak lengkap"
    ]);
    exit;
}

// Sanitasi / Ambil Data
$employee_id = $conn->real_escape_string($data['employee_id']);
$name        = $conn->real_escape_string($data['name']);
$division    = $conn->real_escape_string($data['division']);
$position    = $conn->real_escape_string($data['position'] ?? '');
$shift       = $conn->real_escape_string($data['shift'] ?? '');
$email       = $conn->real_escape_string($data['email'] ?? '');
$phone       = $conn->real_escape_string($data['phone'] ?? '');
$photo       = $conn->real_escape_string($data['photo'] ?? 'assets/default-user.jpg');
$created_at  = date("Y-m-d H:i:s");

// Query
$sql = "INSERT INTO employees 
(employee_id, name, division, position, shift, email, phone, photo, created_at)
VALUES
('$employee_id','$name','$division','$position','$shift','$email','$phone','$photo','$created_at')";

if ($conn->query($sql)) {
    echo json_encode([
        "status" => true,
        "message" => "Data karyawan berhasil disimpan"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal menyimpan data"
    ]);
}
