<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

// 1. Cek ID (Wajib Ada untuk Update)
if (empty($_POST['id'])) {
    echo json_encode([
        "status" => false, 
        "message" => "ID karyawan tidak ditemukan (Pastikan JS mengirim 'id')"
    ]);
    exit;
}

// 2. Ambil Data
$id          = $conn->real_escape_string($_POST['id']); // Primary Key
$employee_id = $conn->real_escape_string($_POST['employee_id']);
$name        = $conn->real_escape_string($_POST['name']);
$division    = $conn->real_escape_string($_POST['division']);
$position    = $conn->real_escape_string($_POST['position'] ?? '');
$shift       = $conn->real_escape_string($_POST['shift'] ?? '');
$email       = $conn->real_escape_string($_POST['email'] ?? '');
$phone       = $conn->real_escape_string($_POST['phone'] ?? '');

// 3. LOGIKA FOTO (CRUCIAL PART)
// Kita harus cek dulu: User upload foto baru atau tidak?

$sql_photo_part = ""; // String tambahan untuk query SQL

if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
    // === USER UPLOAD FOTO BARU ===
    
    $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (in_array($_FILES['photo']['type'], $allowedTypes)) {
        $ext = pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION);
        $photoName = uniqid() . "." . $ext;
        
        // Gunakan logic path Linux yang sudah sukses tadi
        $uploadDir = __DIR__ . '/../uploads/'; 
        if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
        
        $targetFile = $uploadDir . $photoName;

        if (move_uploaded_file($_FILES['photo']['tmp_name'], $targetFile)) {
            $photoPath = "uploads/" . $photoName;
            
            // Tambahkan syntax update foto ke SQL
            $sql_photo_part = ", photo = '$photoPath'";
        }
    }
}
// Jika user TIDAK upload foto, $sql_photo_part tetap kosong.
// Artinya kolom 'photo' di database tidak akan disentuh.

// 4. Query Update
// Perhatikan logic SQL-nya:
$sql = "UPDATE employees SET 
        employee_id = '$employee_id',
        name = '$name',
        division = '$division',
        position = '$position',
        shift = '$shift',
        email = '$email',
        phone = '$phone'
        $sql_photo_part 
        WHERE id = '$id'";

// Debugging (Opsional, cek di Network Tab jika error)
// echo json_encode(["debug_sql" => $sql]); exit;

if ($conn->query($sql)) {
    echo json_encode([
        "status" => true,
        "message" => "Data berhasil diperbarui!"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal update: " . $conn->error
    ]);
}
?>