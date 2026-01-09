<?php
include "db.php";

// 1. Set Header agar browser membacanya sebagai file Excel
header("Content-type: application/vnd-ms-excel");
header("Content-Disposition: attachment; filename=Data_Karyawan_BVII.xls");

// 2. Query Data (Join dengan logic sort divisi biar rapi)
$sql = "SELECT * FROM employees ORDER BY division ASC, name ASC";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html>
<head>
    <style>
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
    </style>
</head>
<body>
    <center>
        <h2>LAPORAN DATA KARYAWAN</h2>
        <h3>PT BVII CORPORATION</h3>
        <p>Per Tanggal: <?php echo date("d-m-Y H:i:s"); ?></p>
    </center>
    <br>
    
    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>ID Karyawan</th>
                <th>Nama Lengkap</th>
                <th>Divisi</th>
                <th>Jabatan</th>
                <th>Shift</th>
                <th>Email</th>
                <th>No HP</th>
                <th>Terdaftar</th>
            </tr>
        </thead>
        <tbody>
            <?php 
            $no = 1;
            while($row = $result->fetch_assoc()): 
            ?>
            <tr>
                <td><?= $no++ ?></td>
                <td>'<?= $row['employee_id'] ?></td>
                <td><?= $row['name'] ?></td>
                <td><?= $row['division'] ?></td>
                <td><?= $row['position'] ?></td>
                <td><?= $row['shift'] ?></td>
                <td><?= $row['email'] ?></td>
                <td>'<?= $row['phone'] ?></td>
                <td><?= $row['created_at'] ?></td>
            </tr>
            <?php endwhile; ?>
        </tbody>
    </table>
</body>
</html>