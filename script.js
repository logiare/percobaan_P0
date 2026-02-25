// --- 1. HAMBURGER MENU (NAVBAR) ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// --- 2. LIGHTBOX GALLERY ---
function openLightbox(element) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    
    // Cek jika element memiliki gambar
    const img = element.querySelector("img");
    if (img && lightbox && lightboxImg) {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    }
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if(lightbox) {
        lightbox.style.display = "none";
    }
}

// --- 3. AUTH PAGE (LOGIN/REGISTER) ---

// Toggle antar form Login dan Register
function switchForm(type) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');

    if(loginForm && registerForm) {
        if (type === 'login') {
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            loginBtn.classList.add('active');
            registerBtn.classList.remove('active');
        } else {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
            loginBtn.classList.remove('active');
            registerBtn.classList.add('active');
        }
    }
}

// Fitur Show/Hide Password (Mata)
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling; // Icon ada setelah input

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// --- 4. SIMULASI REAL-TIME QUOTA MONITORING ---

// Data Awal Kuota
let quotas = {
    biasa: 50,
    elektronik: 35,
    prioritas: 15
};

// Jalankan saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    // 1. Set Tanggal Hari Ini
    const dateElement = document.getElementById('current-date');
    if(dateElement) {
        const today = new Date();
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        dateElement.innerText = today.toLocaleDateString('id-ID', options);
        
        // Jalankan update tampilan awal
        updateQuotaUI();
        
        // Mulai simulasi pengurangan kuota
        startQuotaSimulation();
    }
});

function startQuotaSimulation() {
    // Jalankan interval setiap 4 detik
    setInterval(() => {
        // Peluang 70% kuota berkurang agar tidak terlalu cepat habis
        if (Math.random() > 0.3) { 
            decreaseQuota();
        }
    }, 4000);
}

function decreaseQuota() {
    // Pilih tipe paspor secara acak
    const types = ['biasa', 'elektronik', 'prioritas'];
    const randomType = types[Math.floor(Math.random() * types.length)];

    // Cek jika kuota masih ada, kurangi 1
    if (quotas[randomType] > 0) {
        quotas[randomType]--;
        updateQuotaUI(randomType);
    }
}

function updateQuotaUI(typeChanged) {
    // Helper function untuk update elemen HTML
    const updateItem = (type, max) => {
        const elNumber = document.getElementById(`quota-${type}`);
        const elBar = document.getElementById(`bar-${type}`);
        
        if (elNumber && elBar) {
            // Update Angka
            if(quotas[type] <= 5) {
                // Format angka 01, 02.. jika di bawah 10
                elNumber.innerText = quotas[type] < 10 ? "0" + quotas[type] : quotas[type];
                if(quotas[type] === 0) elNumber.innerText = "HABIS";
                
                // Tambahkan kelas kritis (warna merah)
                elNumber.closest('.quota-monitor-card').classList.add('critical');
            } else {
                elNumber.innerText = quotas[type];
            }

            // Update Progress Bar
            let percentage = (quotas[type] / max) * 100;
            elBar.style.width = percentage + "%";
        }
    };

    // Update sesuai kebutuhan
    if (!typeChanged) {
        // Update semua (saat load awal)
        updateItem('biasa', 50);
        updateItem('elektronik', 35);
        updateItem('prioritas', 15);
    } else {
        // Update hanya yang berubah
        let max = typeChanged === 'biasa' ? 50 : (typeChanged === 'elektronik' ? 35 : 15);
        updateItem(typeChanged, max);
    }
}