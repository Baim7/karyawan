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

    const photoInput = document.getElementById("photo");
    const file = photoInput.files[0];

    if (file) {
        validatePhoto(file);

        const reader = new FileReader();
        reader.onload = () => sendEmployee(getFormData(reader.result));
        reader.readAsDataURL(file);
    } else {
        sendEmployee(getFormData(null));
    }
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
function sendEmployee(data) {
    const url = editMode ? "api/update.php" : "api/create.php";

    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        if (!res.status) throw new Error(res.message);

        alert(res.message);
        resetFormState();
        getEmployees();
    })
    
    .catch(err => {
        console.error(err);
        alert("Terjadi kesalahan saat menyimpan data");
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

function saveEmployee(photoUrl) {
    // Versi DATABASE
    const data = {
        employee_id: employee_id.value,
        name: firstName.value + " " + lastName.value,
        division: division.value,
        position: position.value,
        shift: shift.value,
        email: email.value,
        phone: phone.value,
        photo: photoUrl
    };

    let url = "api/create.php";

    if (editMode) {
        url = "api/update.php";
        data.id = selectedId;
    }

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        if (res.status) {
            alert(res.message);

            document.getElementById("employeeForm").reset();
            formModal.style.display = "none";
            
            editMode = false;
            selectedId = data.id || null;

            getEmployees(); // reload dari DB
        } else {
            alert(res.message);
        }
    })
    .catch(err => {
        console.error(err);
        alert("Gagal koneksi ke server");
    });





    // fetch("api/create.php", {
    //     method: "POST",
    //     headers: {
    //         "Content-Type": "application/json"
    //     },
    //     body: JSON.stringify(data)
    // })
    // .then(res => res.json())
    // .then(res => {
    //     if (res.status) {
    //         alert(res.message);

    //         document.getElementById("employeeForm").reset();
    //         formModal.style.display = "none";

    //         // 🔥 INI KUNCINYA
    //         getEmployees();
    //     } else {
    //         alert(res.message);
    //     }
    // })
    // .catch(err => {
    //     console.error(err);
    //     alert("Gagal koneksi ke server");
    // });


    // VERSI ARRAY
    // const now = new Date();
    // const timestamp = now.toLocaleString("id-ID");

    // if (editMode && selectedIndex != null) {
    //     // UPDATE DATA
    //     employees[selectedIndex] = {
    //         ...employees[selectedIndex],
    //         name: firstName.value + " " + lastName.value,
    //         id: employeeId.value,
    //         division: division.value,
    //         position: position.value,
    //         shift: shift.value,
    //         email: email.value,
    //         phone: phone.value,
    //         photo: photoUrl || employees[selectedIndex].photo,
    //     };
    // } else {
    //     // CREATE DATA
    //     employees.push({
    //         name: firstName.value + " " + lastName.value,
    //         id: employeeId.value,
    //         division: division.value,
    //         position: position.value,
    //         shift: shift.value,
    //         email: email.value,
    //         phone: phone.value,
    //         photo: photoUrl,
    //         createdAt: timestamp
    //     });
    // }

    // editMode = false;
    // selectedIndex = null;
    // renderEmployees();
    // document.getElementById("employeeForm").reset();
    // formModal.style.display = "none";
}


// RENDER LIST
function renderEmployees(data){
    employeeContainer.innerHTML = "";

    const divisions = [...new Set(data.map(emp => emp.division))];

    divisions.forEach(div => {

        // const group = document.createElement("div");
        // group.className = "division-group";

        // const title = document.createElement("h3");
        // title.textContent = division;
        // group.appendChild(title);

        const divBox = document.createElement("div");
        divBox.className = "division";
        divBox.innerHTML = `<h2>Divisi ${div}</h2>`;

        const list = document.createElement("div");
        list.className = "employee-list";

        data
            .filter( emp => emp.division === div)
            .forEach(emp => {
                const card =  document.createElement("div");
                card.className = "employee-card";
                card.innerHTML = `
                    <img src="${emp.photo}">
                    <p>${emp.name}</p>
                `;
                card.onclick = () => showDetail(emp);
                list.appendChild(card);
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

    document.getElementById("detailContent").innerHTML = `
        <div class="detail-photo">
            <img src="${emp.photo}">
        </div>
        <p><b>Nama:</b> ${emp.name}</p>
        <p><b>ID:</b> ${emp.employee_id}</p>
        <p><b>Divisi:</b> ${emp.division}</p>
        <p><b>Jabatan:</b> ${emp.position}</p>
        <p><b>Shift:</b> ${emp.shift}</p>
        <p><b>Email:</b> ${emp.email}</p>
        <p><b>No HP:</b> ${emp.phone}</p>
        <p><b>Status Aktif Sejak:</b><br>${emp.created_at}</p>
    `;
}


// DELETE
document.getElementById("deleteBtn").onclick = () => {
    if (!selectedId) return;

    if (!confirm("Yakin ingin menghapus data ini?")) return;

    fetch("api/delete.php",{
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({id: selectedId})
    })
    .then(res => res.json())
    .then(res => {
        if (res.status) {
            alert(res.message);
            detailModal.style.display = "none";
            selectedId = null;
            getEmployees();
        }
        else {
            alert(res.message);
        }
    }) 
    .catch(err => {
        console.error(err);
        alert("Gagal koneksi ke server");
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

    const [first, ...rest] = emp.name.split(" ");
    firstName.value = first;
    lastName.value = rest.join(" ");

    employee_id.value = emp.employee_id;
    division.value = emp.division;
    position.value = emp.position;
    shift.value = emp.shift;
    email.value = emp.email;
    phone.value = emp.phone;
};
// document.getElementById("editBtn").onclick = () => {
//     if (!selectedId) return;

//     // const emp = employees[selectedId];

//     editMode = true;
//     detailModal.style.display = "none";
//     formModal.style.display = "block";

//     const emp = employees.find(emp => emp.id === selectedId);
//     // const fullName = selectedEmployee.name.split(" ");
//     // firstName.value = fullName[0];
//     // lastName.value  = fullName.slice(1).join(" ");
//     firstName.value = emp.name.split(" ")[0];
//     lastName.value = emp.name.split(" ").slice(1).join(" ");
//     employee_id.value = emp.employee_id;
//     division.value = emp.division;
//     position.value = emp.position;
//     shift.value = emp.shift;
//     email.value = emp.email;
//     phone.value = emp.phone;

//     // Ganti Judul Modal Saat Edit
//     document.getElementById("formTitle").innerText = "Edit Data Karyawan";

    
// };

function getFormData(photoUrl = null) {
    return {
        id: editMode ? selectedId : null,
        employee_id: employee_id.value.trim(),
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
