<?php
session_start();
header("Content-Type: application/json");
include "db.php";

// Cek apakah user sudah login
if (!isset($_SESSION['user_id'])) {
    echo json_encode(["status" => false, "message" => "Anda belum login!"]);
    exit;
}

$user_id = $_SESSION['user_id'];
$old_pass = $_POST['old_password'] ?? '';
$new_pass = $_POST['new_password'] ?? '';

if (empty($old_pass) || empty($new_pass)) {
    echo json_encode(["status" => false, "message" => "Password lama dan baru harus diisi"]);
    exit;
}

// 1. Ambil Password Lama dari Database
$stmt = $conn->prepare("SELECT password FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

// 2. Cek Password Lama Benar/Salah
if (password_verify($old_pass, $user['password'])) {
    
    // 3. Enkripsi Password Baru
    $new_hash = password_hash($new_pass, PASSWORD_DEFAULT);
    
    // 4. Update Database
    $update = $conn->prepare("UPDATE users SET password = ? WHERE id = ?");
    $update->bind_param("si", $new_hash, $user_id);
    
    if ($update->execute()) {
        echo json_encode(["status" => true, "message" => "Password berhasil diubah!"]);
    } else {
        echo json_encode(["status" => false, "message" => "Gagal update database"]);
    }
} else {
    echo json_encode(["status" => false, "message" => "Password lama salah!"]);
}
?>