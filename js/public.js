document.addEventListener("DOMContentLoaded", () => {
    
    // 1. LOGIC HALAMAN ABOUT (Load Team)
    const teamGrid = document.getElementById("teamGrid");
    if (teamGrid) {
        fetch("api/get_team.php") // Pastikan file ini ada dari langkah sebelumnya
        .then(res => res.json())
        .then(res => {
            if (res.status && res.data.length > 0) {
                teamGrid.innerHTML = "";
                res.data.forEach(emp => {
                    const photo = emp.photo ? emp.photo : "assets/default-user.jpg";
                    teamGrid.innerHTML += `
                        <div class="team-card">
                            <img src="${photo}" class="team-img" alt="${emp.name}">
                            <div class="team-info">
                                <h3>${emp.name}</h3>
                                <span>Head of ${emp.division}</span>
                            </div>
                        </div>
                    `;
                });
            } else {
                teamGrid.innerHTML = "<p>Belum ada data pimpinan.</p>";
            }
        })
        .catch(err => console.error(err));
    }

    // 2. LOGIC HALAMAN CONTACT (Kirim Pesan)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const btn = this.querySelector("button");
            const originalText = btn.innerText;
            
            btn.innerText = "Mengirim...";
            btn.disabled = true;

            const formData = new FormData(this);

            fetch("api/send_message.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.json())
            .then(res => {
                alert(res.message); // Bisa diganti Toast kalau mau
                if (res.status) {
                    this.reset();
                }
            })
            .catch(err => alert("Gagal koneksi server"))
            .finally(() => {
                btn.innerText = originalText;
                btn.disabled = false;
            });
        });
    }
});

// --- HERO SLIDESHOW LOGIC ---
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
    const slideInterval = 5000; // Ganti gambar setiap 5000ms (5 detik)

    // Pastikan ada slide sebelum dijalankan
    if (slides.length > 0) {
        setInterval(nextSlide, slideInterval);
    }

    function nextSlide() {
        // 1. Hilangkan class 'active' dari slide sekarang
        slides[currentSlide].classList.remove("active");

        // 2. Pindah ke index berikutnya (looping)
        currentSlide = (currentSlide + 1) % slides.length;

        // 3. Tambahkan class 'active' ke slide baru
        slides[currentSlide].classList.add("active");
    }
});