// --- KEAMANAN HALAMAN ---
// Cek apakah user punya "tiket" login di localStorage
if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login.html'; // Tendang ke login jika belum masuk
}

// LOGOUT LOGIC
const btnLogout = document.getElementById("btnLogout");
if(btnLogout){
    btnLogout.onclick = () => {
        fetch('api/logout.php')
        .then(() => {
            localStorage.removeItem('isLoggedIn'); // Hapus tiket
            window.location.href = 'login.html';   // Balik ke login
        });
    };
}

// Inisialisasi & Variable Global
const DEFAULT_PHOTO = "assets/default-user.jpg";
const employeeContainer = document.getElementById("employeeContainer");
const formModal = document.getElementById("formModal");
const detailModal = document.getElementById("detailModal");
const btnAdd = document.getElementById("btnAdd");

    let editMode = false; //Penanda untuk membedakan apakah kita sedang menambah data baru atau mengedit data lama.
    let selectedId = null; //id karyawan dari database
    let employees = []; //Array untuk menampung seluruh data karyawan (Cahce data dari server)
    let selectedEmployee = null; //Variabel untuk menyimpan employee yang dipilih
// let selectedIndex = null; // simpan index karyawan yang sedang dipilih/diklik




// OPEN & CLOSE MODAL

document.querySelectorAll(".close").forEach(btn => {
    btn.onclick = () => {
        formModal.style.display = "none";
        detailModal.style.display = "none";
    }
});

btnAdd.onclick = () => {
    editMode = false;
    document.getElementById("formTitle").innerText = "Form Registrasi Karyawan";
    formModal.style.display = "block";
};
// formModal.style.display = "block";

// SUBMIT FORM
// document.getElementById("employeeForm").addEventListener("submit", function(e){
//     e.preventDefault();

//     const photoInput = document.getElementById("photo");
//     const file = photoInput && photoInput.files.length > 0 ? photoInput.files[0] : null;
//     let photoUrl = DEFAULT_PHOTO;

//     if (file) {
//         const allowedTypes = ["image/jpeg", "image/png"];
//         if (!allowedTypes.includes(file.type)) {
//             alert("Format foto harus JPG atau PNG");
//             return;
//         }

//         if (file.size > 1024 * 1024) {
//             alert("Ukuran foto maksimal 1 MB");
//             return;
//         }

//         const reader = new FileReader();
//         reader.onload = function () {
//             saveEmployee(reader.result);
//         };
//         reader.readAsDataURL(file);

//     } else {
//         saveEmployee(editMode ? null : photoUrl);
//         // if (editMode){
//         //     saveEmployee(null);
//         // } else {
//         //     saveEmployee(photoUrl);
//         // }
//     }
// });

document.getElementById("employeeForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // 1. Buat FormData Kosong
    const formData = new FormData(); 

    // 2. Ambil Value Manual Satu per Satu (Jalan Pintas Anti-Cache)
    const firstName = document.getElementById("firstName").value;
    const lastName  = document.getElementById("lastName").value;
    
    formData.append("name", firstName + " " + lastName); // Gabung nama
    formData.append("employee_id", document.getElementById("employee_id").value);
    formData.append("division", document.getElementById("division").value);
    formData.append("position", document.getElementById("position").value);
    formData.append("shift", document.getElementById("shift").value);
    formData.append("email", document.getElementById("email").value);
    formData.append("phone", document.getElementById("phone").value);

    // 3. Handle Foto Manual
    const photoInput = document.getElementById("photo");
    if (photoInput.files.length > 0) {
        formData.append("photo", photoInput.files[0]);
    }

    // 4. Handle ID jika sedang Edit Mode
    if (editMode) {
        formData.append("id", selectedId);
    }

    // --- DEBUGGING (Boleh dihapus nanti) ---
    console.log("=== DATA YANG AKAN DIKIRIM (MANUAL) ===");
    for (var pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
    }
    // ---------------------------------------

    sendEmployee(formData);
});


// Validasi Foto
function validatePhoto(file) {
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        alert("Format foto harus JPG atau PNG");
        throw new Error("Invalid file type");
    }

    if (file.size > 1024 * 1024) {
        alert("Ukuran foto maksimal 1 MB");
        throw new Error("File too large");
    }
}

// Kirim Data Karyawan ke Server (CREATE & UPDATE)
// Arsitektur baru
function sendEmployee(data) {
    console.log("Mengirim data karyawan...", data);

    const url = editMode ? "api/update.php" : "api/create.php";

    fetch(url, {
        method: "POST",
        // headers: { "Content-Type": "application/json" },
        // body: JSON.stringify(data)
        body: data //Tanpa set header, biarkan browser yang mengaturnya 
    })
    .then(res => res.json())
    .then(res => {
        if (!res.status) throw new Error(res.message);
        showToast(res.message, "success");

        // alert(res.message);
        resetFormState();
        getEmployees();
    })

    .catch(err => {
        console.error(err);
        // alert("Terjadi kesalahan saat menyimpan data");
        showToast(err.message || "Terjadi kesalahan saat menyimpan data", "error");
    });
}


// Reset State Form Setelah Submit
function resetFormState() {
    document.getElementById("employeeForm").reset();
    formModal.style.display = "none";
    editMode = false;
    selectedId = null;
}

// Simpan Data Karyawan (CREATE & UPDATE)
// Arsitektur lama
// function saveEmployee(photoUrl) {
//     // Versi DATABASE
//     const data = {
//         employee_id: employee_id.value,
//         name: firstName.value + " " + lastName.value,
//         division: division.value,
//         position: position.value,
//         shift: shift.value,
//         email: email.value,
//         phone: phone.value,
//         photo: photoUrl
//     };

//     let url = "api/create.php";

//     if (editMode) {
//         url = "api/update.php";
//         data.id = selectedId;
//     }

//     fetch(url, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify(data)
//     })
//     .then(res => res.json())
//     .then(res => {
//         if (res.status) {
//             alert(res.message);

//             document.getElementById("employeeForm").reset();
//             formModal.style.display = "none";
            
//             editMode = false;
//             selectedId = data.id || null;

//             getEmployees(); // reload dari DB
//         } else {
//             alert(res.message);
//         }
//     })
//     .catch(err => {
//         console.error(err);
//         alert("Gagal koneksi ke server");
//     });





//     // fetch("api/create.php", {
//     //     method: "POST",
//     //     headers: {
//     //         "Content-Type": "application/json"
//     //     },
//     //     body: JSON.stringify(data)
//     // })
//     // .then(res => res.json())
//     // .then(res => {
//     //     if (res.status) {
//     //         alert(res.message);

//     //         document.getElementById("employeeForm").reset();
//     //         formModal.style.display = "none";

//     //         // 🔥 INI KUNCINYA
//     //         getEmployees();
//     //     } else {
//     //         alert(res.message);
//     //     }
//     // })
//     // .catch(err => {
//     //     console.error(err);
//     //     alert("Gagal koneksi ke server");
//     // });


//     // VERSI ARRAY
//     // const now = new Date();
//     // const timestamp = now.toLocaleString("id-ID");

//     // if (editMode && selectedIndex != null) {
//     //     // UPDATE DATA
//     //     employees[selectedIndex] = {
//     //         ...employees[selectedIndex],
//     //         name: firstName.value + " " + lastName.value,
//     //         id: employeeId.value,
//     //         division: division.value,
//     //         position: position.value,
//     //         shift: shift.value,
//     //         email: email.value,
//     //         phone: phone.value,
//     //         photo: photoUrl || employees[selectedIndex].photo,
//     //     };
//     // } else {
//     //     // CREATE DATA
//     //     employees.push({
//     //         name: firstName.value + " " + lastName.value,
//     //         id: employeeId.value,
//     //         division: division.value,
//     //         position: position.value,
//     //         shift: shift.value,
//     //         email: email.value,
//     //         phone: phone.value,
//     //         photo: photoUrl,
//     //         createdAt: timestamp
//     //     });
//     // }

//     // editMode = false;
//     // selectedIndex = null;
//     // renderEmployees();
//     // document.getElementById("employeeForm").reset();
//     // formModal.style.display = "none";
// }


function formatDate(dateString) {
    const date = new Date(dateString);
    // Contoh output: 10 Jan 2025
    return date.toLocaleDateString('id-ID', {
        day: 'numeric', month: 'short', year: 'numeric'
    });
}

// RENDER LIST
function renderEmployees(data){
    employeeContainer.innerHTML = "";

    // ambil daftar divisi unik
    const divisions = [...new Set(data.map(emp => emp.division))];

    divisions.forEach(div => {

        // const group = document.createElement("div");
        // group.className = "division-group";

        // const title = document.createElement("h3");
        // title.textContent = division;
        // group.appendChild(title);

        const divBox = document.createElement("div");
        divBox.className = "division";
        divBox.innerHTML = `<h2>${div}</h2>`;

        const headerRow = document.createElement("div");
        headerRow.className = "list-header";
        headerRow.innerHTML = `
            <span>NAMA</span>
            <span>JABATAN</span>
            <span style="text-align: right;">TERDAFTAR</span>
        `;
        divBox.appendChild(headerRow);

        const list = document.createElement("div");
        list.className = "employee-list";

        data
            .filter( emp => emp.division === div)
            .forEach(emp => {
                // Di dalam loop render:
                const row = document.createElement("div");
                row.className = "employee-row";

                // Cek apakah ada foto, kalau error/kosong pakai default
                const photoSrc = emp.photo ? emp.photo : "assets/default-user.jpg";

                const dateDisplay = formatDate(emp.created_at);

                row.innerHTML = `
                    <div class="emp-info">
                        <img src="${photoSrc}" alt="Foto">
                        <span class="emp-name">${emp.name}</span>
                    </div>
                    
                    <div class="emp-pos">${emp.position}</div>
                    
                    <div class="emp-date">${dateDisplay}</div>
                `;
                row.onclick = () => showDetail(emp);
                list.appendChild(row);
            });
        // data
        //     .filter(emp => emp.division === division)
        //     .forEach(emp => {
        //         const item = document.createElement("div");
        //         item.className = "employee-item";
        //         item.textContent = emp.name;

        //         item.onclick = () => showDetail(emp);

        //         group.appendChild(item);
        //     });

//         employees
//             .filter(emp => emp.division === div)
//             .forEach((emp) => {
//                 const card = document.createElement("div");
//                 card.className = "employee-card";
//                 card.innerHTML = `<img src="${emp.photo}">
//                 <p>${emp.name}</p>
// `;
//                 card.onclick = () => showDetail(emp);
//                 list.appendChild(card);
//             });

        divBox.appendChild(list);
        employeeContainer.appendChild(divBox);
        // employeeContainer.appendChild(group);
    });
}

// RENDER DATA
function getEmployees() {
    fetch("api/read.php")
    .then(res => res.json())
    .then(res => {
            if (res.status) {
                employees = res.data;
                renderEmployees(employees);
            } else {
                alert(res.message);
            }
        })
        .catch(err => {
            console.error(err);
            alert("Gagal mengambil data");
        });
}

// DETAIL MODAL
function showDetail(emp){
    // selectedIndex = index;
    selectedId = emp.id;
    selectedEmployee = emp;
    detailModal.style.display = "block";

    // Format Tanggal
    const dateDisplay = new Date(emp.created_at).toLocaleDateString('id-ID');
    const photoSrc = emp.photo ? emp.photo : "assets/default-user.jpg";

    // document.getElementById("detailContent").innerHTML = `
    //     <div class="detail-photo">
    //         <img src="${emp.photo}">
    //     </div>
    //     <p><b>Nama:</b> ${emp.name}</p>
    //     <p><b>ID:</b> ${emp.employee_id}</p>
    //     <p><b>Divisi:</b> ${emp.division}</p>
    //     <p><b>Jabatan:</b> ${emp.position}</p>
    //     <p><b>Shift:</b> ${emp.shift}</p>
    //     <p><b>Email:</b> ${emp.email}</p>
    //     <p><b>No HP:</b> ${emp.phone}</p>
    //     <p><b>Status Aktif Sejak:</b><br>${emp.created_at}</p>
    // `;
    document.getElementById("detailContent").innerHTML = `
        <div class="form-left" style="border-right:1px solid #eee;">
            <div class="img-preview-box">
                <img src="${photoSrc}" style="width:150px; height:150px; border-radius:50%; object-fit:cover;">
            </div>
            <h3 style="margin:10px 0; color:#2c3e50;">${emp.name}</h3>
            <span class="emp-pos" style="margin:0;">${emp.position}</span>
        </div>

        <div class="form-right">
            <div class="input-group-row">
                <div class="input-box"><label>ID Karyawan</label><strong>${emp.employee_id}</strong></div>
                <div class="input-box"><label>Divisi</label><strong>${emp.division}</strong></div>
            </div>
            <hr style="border:0; border-top:1px solid #eee; width:100%;">
            <div class="input-group-row">
                <div class="input-box"><label>Shift</label><strong>${emp.shift}</strong></div>
                <div class="input-box"><label>No HP</label><strong>${emp.phone}</strong></div>
            </div>
            <div class="input-box"><label>Email</label><strong>${emp.email}</strong></div>
            <div class="input-box"><label>Terdaftar Sejak</label><small>${dateDisplay}</small></div>
        </div>
    `;
}


// DELETE
document.getElementById("deleteBtn").onclick = () => {
    if (!selectedId) return;

    if (!confirm("Yakin ingin menghapus data ini?")) return;

    fetch("api/delete.php",{
        method: "POST",
        // headers: { "Content-Type": "application/json"},
        body: JSON.stringify({id: selectedId})
    })
    .then(res => res.json())
    .then(res => {
        if (res.status) {
            // alert(res.message);
            showToast("Data berhasil dihapus", "success");
            detailModal.style.display = "none";
            selectedId = null;
            getEmployees();
        }
        else {
            // alert(res.message);
            showToast(res.message, "error");
        }
    }) 
    .catch(err => {
        console.error(err);
        // alert("Gagal koneksi ke server");
        showToast("Gagal koneksi ke server", "error");
    });
    
    // VERSI ARRAY
    // if(selectedIndex !== null){
    //     employees.splice(selectedIndex,1);
    //     renderEmployees();
    //     detailModal.style.display = "none";
    // }
};

// BUKA FORM & ISI DATA
document.getElementById("editBtn").onclick = () => {
    if (!selectedId) return;

    const emp = employees.find(e => e.id === selectedId);

    editMode = true;
    detailModal.style.display = "none";
    formModal.style.display = "block";

    document.getElementById("formTitle").innerText = "Edit Data Karyawan";

    // Set Gambar Preview dengan Foto Lama
    const photoSrc = emp.photo ? emp.photo : "assets/default-user.jpg";
    document.getElementById("imgPreview").src = photoSrc;

    // Split nama
    const nameParts = emp.name.split(" ");
    document.getElementById("firstName").value = nameParts[0];
    document.getElementById("lastName").value = nameParts.slice(1).join(" ");    const [first, ...rest] = emp.name.split(" ");
    firstName.value = first;
    lastName.value = rest.join(" ");

    // Isi sisa form
    document.getElementById("employee_id").value = emp.employee_id;
    document.getElementById("division").value = emp.division;
    document.getElementById("position").value = emp.position;
    document.getElementById("shift").value = emp.shift;
    document.getElementById("email").value = emp.email;
    document.getElementById("phone").value = emp.phone;
};

function getFormData(photoUrl = null) {
    return {
        id: editMode ? selectedId : null,
        employee_id: document.getElementById("employee_id").value.trim(),
        name: `${firstName.value.trim()} ${lastName.value.trim()}`,
        division: division.value,
        position: position.value,
        shift: shift.value,
        email: email.value.trim(),
        phone: phone.value.trim(),
        photo: photoUrl
    };
}



// AUTO LOAD DATA SAAT HALAMAN DIBUKA
document.addEventListener("DOMContentLoaded", () => {
    getEmployees();
});

function showToast(message, type = "success") {
    const toastBox = document.getElementById("toastBox");
    const toast = document.createElement("div");
    
    // Ikon berdasarkan tipe
    const icon = type === "success" ? "✅" : "❌";
    
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i>${icon}</i> ${message}`;
    
    toastBox.appendChild(toast);

    // Hapus elemen setelah 3.5 detik
    setTimeout(() => {
        toast.remove();
    }, 3500);
}

document.getElementById("photo").onchange = function(evt) {
    const [file] = this.files;
    if (file) {
        document.getElementById("imgPreview").src = URL.createObjectURL(file);
    }
};

// Update tombol Add agar reset preview gambar
btnAdd.onclick = () => {
    editMode = false;
    document.getElementById("formTitle").innerText = "Form Registrasi";
    document.getElementById("imgPreview").src = "assets/default-user.jpg"; // Reset gambar
    document.getElementById("employeeForm").reset();
    formModal.style.display = "block";
};


// --- FITUR GANTI PASSWORD ---

const passwordModal = document.getElementById("passwordModal");
const btnChangePass = document.getElementById("btnChangePass");

if (btnChangePass) {
    btnChangePass.onclick = () => {
        passwordModal.style.display = "block";
        document.getElementById("passwordForm").reset();
        
        // Reset semua input kembali jadi titik-titik (hide) saat dibuka
        document.querySelectorAll('.pass-wrapper input').forEach(input => input.type = "password");
    };
}

document.querySelector(".pass-close").onclick = () => {
    passwordModal.style.display = "none";
};

// 1. FUNGSI TOGGLE LIHAT PASSWORD
function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        // Opsional: Ganti ikon jadi mata dicoret (kalau mau)
        // icon.innerText = "🙈"; 
    } else {
        input.type = "password";
        // icon.innerText = "👁️";
    }
}

// Handle Submit Ganti Password
document.getElementById("passwordForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const oldPass = document.getElementById("oldPass").value;
    const newPass = document.getElementById("newPass").value;
    const confirmPass = document.getElementById("confirmPass").value;

    // VALIDASI FRONTEND: Cek apakah konfirmasi cocok?
    if (newPass !== confirmPass) {
        showToast("Konfirmasi password tidak cocok!", "error");
        return; // Stop, jangan kirim ke server
    }

    // VALIDASI TAMBAHAN: Password minimal 6 karakter (Opsional tapi bagus)
    if (newPass.length < 5) {
        showToast("Password minimal 5 karakter", "error");
        return;
    }

    // Jika aman, baru kirim ke backend
    const formData = new FormData(this);

    fetch('api/change_password.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(res => {
        if (res.status) {
            showToast("Password Berhasil Diubah!", "success");
            passwordModal.style.display = "none";
            this.reset();
        } else {
            showToast(res.message, "error");
        }
    })
    .catch(err => {
        showToast("Terjadi kesalahan sistem", "error");
    });
});

// --- LOGIKA DROPDOWN EXPORT ---

// 1. Fungsi Buka/Tutup saat tombol diklik
function toggleDropdown() {
    document.getElementById("myDropdown").classList.toggle("show");
}

// 2. Fungsi Tutup Menu jika klik di luar tombol
window.onclick = function(event) {
    if (!event.target.matches('.btn-export')) {
        const dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}