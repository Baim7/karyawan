<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$name = $conn->real_escape_string($_POST['name'] ?? '');
$email = $conn->real_escape_string($_POST['email'] ?? '');
$message = $conn->real_escape_string($_POST['message'] ?? '');

if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(["status" => false, "message" => "Harap isi semua kolom!"]);
    exit;
}

$sql = "INSERT INTO messages (name, email, message) VALUES ('$name', '$email', '$message')";

if ($conn->query($sql)) {
    echo json_encode(["status" => true, "message" => "Pesan Anda berhasil dikirim!"]);
} else {
    echo json_encode(["status" => false, "message" => "Gagal mengirim pesan."]);
}
?>