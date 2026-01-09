<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

// 1. Validasi Input Dasar
if (empty($_POST['employee_id']) || empty($_POST['name']) || empty($_POST['division'])) {
    echo json_encode(["status" => false, "message" => "Data wajib tidak lengkap!"]);
    exit;
}

// 2. Siapkan Data
$employee_id = $conn->real_escape_string($_POST['employee_id']);
$name        = $conn->real_escape_string($_POST['name']);
$division    = $conn->real_escape_string($_POST['division']);
$position    = $conn->real_escape_string($_POST['position'] ?? '');
$shift       = $conn->real_escape_string($_POST['shift'] ?? '');
$email       = $conn->real_escape_string($_POST['email'] ?? '');
$phone       = $conn->real_escape_string($_POST['phone'] ?? '');
$created_at  = date("Y-m-d H:i:s");

// 3. LOGIKA FOTO (DISINI MASALAHNYA)
$photoPath = "assets/default-user.jpg"; // Default awal
$debugMessage = "Tidak ada file yang diupload"; // Pesan debug default

// Cek apakah Javascript mengirim file dengan key 'photo'
if (isset($_FILES['photo'])) {
    
    $fileError = $_FILES['photo']['error'];
    
    // Jika Error = 0 (UPLOAD_ERR_OK), berarti aman
    if ($fileError === UPLOAD_ERR_OK) {
        
        $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        $fileType = $_FILES['photo']['type'];

        if (in_array($fileType, $allowedTypes)) {
            $ext = pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION);
            $photoName = uniqid() . "." . $ext;
            
            // // Cek folder uploads (Naik satu folder dari 'api/' ke root 'karyawan/')
            // $uploadDir = "../uploads/";
            // if (!is_dir($uploadDir)) {
            //     mkdir($uploadDir, 0777, true);
            // }

            $uploadDir = __DIR__ . '/../uploads/';

            // Pastikan folder ada (Code ini lebih kuat)
            if (!file_exists($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }
            
            $targetFile = $uploadDir . $photoName;

            if (move_uploaded_file($_FILES['photo']['tmp_name'], $targetFile)) {
                // SUKSES UPLOAD!
                // Kita simpan path relatif agar bisa dibaca index.html
                $photoPath = "uploads/" . $photoName; 
                $debugMessage = "Upload Berhasil: " . $photoPath;
            } else {
                $debugMessage = "Gagal memindahkan file (Cek Permission Folder)";
            }
        } else {
            $debugMessage = "Tipe file ditolak: " . $fileType;
        }

    } else {
        // TERJEMAHKAN KODE ERROR PHP
        switch ($fileError) {
            case 1: $debugMessage = "File terlalu besar (Melebihi upload_max_filesize di php.ini)"; break;
            case 2: $debugMessage = "File terlalu besar (Melebihi MAX_FILE_SIZE di HTML)"; break;
            case 3: $debugMessage = "File hanya terupload sebagian"; break;
            case 4: $debugMessage = "Tidak ada file yang diupload (Kosong)"; break;
            default: $debugMessage = "Unknown Error Code: " . $fileError; break;
        }
    }
}

// 4. Simpan ke Database
$sql = "INSERT INTO employees 
(employee_id, name, division, position, shift, email, phone, photo, created_at)
VALUES
('$employee_id', '$name', '$division', '$position', '$shift', '$email', '$phone', '$photoPath', '$created_at')";

if ($conn->query($sql)) {
    echo json_encode([
        "status" => true,
        "message" => "Simpan Data Sukses!",
        "debug_photo" => $debugMessage, // <--- BACA INI NANTI
        "saved_path" => $photoPath      // <--- BACA INI NANTI
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Error SQL: " . $conn->error
    ]);
}
?>