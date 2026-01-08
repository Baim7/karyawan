<?php
header("Content-Type: application/json");
include "db.php";

$data = json_decode(file_get_contents("php://input"),true);


//Validasi Data
if (
    empty($data['id']) ||
    empty($data['employee_id']) ||
    empty($data['name']) ||
    empty($data['division'])    
    ) {
    echo json_encode([
        "status" => false,
        "message" => "ID karyawan tidak ditemukan"
    ]);
    exit;
}

//Update Foto


//Ambil & Sanitasi Data
$id          = (int) $data['id'];
$employee_id = $conn->real_escape_string($data['employee_id']);
$name        = $conn->real_escape_string($data['name']);
$division    = $conn->real_escape_string($data['division']);
$position    = $conn->real_escape_string($data['position']);
$shift       = $conn->real_escape_string($data['shift']);
$email       = $conn->real_escape_string($data['email']);
$phone       = $conn->real_escape_string($data['phone']);
// $photo       = $conn->real_escape_string($data['photo']);
$photoSQL = "";
if (!empty($data['photo'])) {
    $photo = $conn->real_escape_string($data['photo']);
    $photoSQL = ", photo = '$photo'";
}


//Query Update
$sql = "UPDATE employees SET
    employee_id = '$employee_id',
    name = '$name',
    division = '$division',
    position = '$position',
    shift = '$shift',
    email = '$email',
    phone = '$phone'";

if (!empty($data['photo'])) {
    $sql .= ", photo = '$photo'";
}

$sql .= " WHERE id = $id";

if ($conn->query($sql)){
    echo json_encode([
        "status" => true,
        "message" => "Data Karyawan berhasil diperbarui"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal memperbarui data"
    ]);
}

file_put_contents("debug.txt", json_encode($data));
?>
