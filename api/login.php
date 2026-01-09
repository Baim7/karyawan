<?php
session_start();
header("Content-Type: application/json");
include "db.php";

$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

if (empty($username) || empty($password)) {
    echo json_encode(["status" => false, "message" => "Username dan Password wajib diisi"]);
    exit;
}

// Cek User di Database
$stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    
    // Verifikasi Password (Hash)
    if (password_verify($password, $user['password'])) {
        // Login Sukses
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['logged_in'] = true;
        
        echo json_encode(["status" => true, "message" => "Login Berhasil"]);
    } else {
        echo json_encode(["status" => false, "message" => "Password salah!"]);
    }
} else {
    echo json_encode(["status" => false, "message" => "Username tidak ditemukan!"]);
}
?>
