const mainButton = document.getElementById('main-button');
const nextToP2 = document.getElementById('next-to-p2');
const typedTextElement = document.getElementById('typed-text');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const longMessageElement = document.getElementById('long-message');
const music = document.getElementById('bg-music');
const noButton = document.getElementById('noButton');

const PESAN_SINGKAT = "Hari ini adalah hari ulang tahun kamu, aku mengucapkan selamat ulang tahun embulku sayang. Semoga apa yang kamu harapkan dan kamu cita-citakan di tahun ini segera tercapai, doa yang terbaik buat kamu. I LOVE U EVERY UNIVERSE. Aku punya kejutan lagi buat kamu... ❤️";

const SURAT_PANJANG = `Halo sayangku... \n\nPertama-tama aku mau minta maaf ke kamu jika aku masih kurang dalam melakukan hal yang terbaik ke kamu, tapi aku akan berusaha melakukan yang terbaik buat kamu. \n\nTerimakasih juga untuk kamu yang selalu berada di samping aku, menerima aku apa adanya dan semua kekurangan yang ada pada diri aku. \n\nAku akan selalu ada buat kamu di kala duka maupun senang, dan selalu mendukung apa yang kamu lakukan jika hal itu adalah hal yang terbaik buat diri kamu sendiri. \n\nDan mungkin kedepannya kamu bisa meredakan emosi dan ego kamu agar kita bisa selalu bersama kedepannya, karena yang kita tau kedua ego gabisa disatukan, salah satu dari kita harus bisa mengalah untuk permasalahan ini. Karena dari diri akupun gabisa untuk selalu merendahkan ego aku untuk kamu. Jadi kalau aku tidak bisa merendahkan ego aku maka tugas kamu adalah merendahkan ego kamu sendiri. \n\nSejujurnya banyak pesan yang ingin aku sampaikan ke kamu, tapi akupun ga bisa mengungkapnya karena mungkin terlalu banyak pesan yang ingin disampaikan kepada kamu, tapi intinya, selamat ulang tahun untuk sayangku yang ke-19. I love you forever and always! ❤️`;

function typeWriter(text, element, speed, callback) {
    let i = 0;
    element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += (text.charAt(i) === "\n") ? "<br>" : text.charAt(i);
            i++;
            // Auto scroll ke bawah saat ngetik (Sangat penting buat pesan panjang)
            const box = element.closest('.scroll-box');
            if (box) {
                box.scrollTop = box.scrollHeight;
            }
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

mainButton.addEventListener('click', () => {
    music.play().catch(() => { console.log("Music interaction required"); });
    mainButton.classList.add('hidden');
    document.getElementById('display-photo').src = "embul.jpeg";
    document.getElementById('photo-container').classList.add('expanded');
    document.getElementById('cake-section').classList.remove('hidden');

    // Smooth transition untuk headline
    document.getElementById('headline').innerText = "Happy Birthday Embul! ❤️";
    typedTextElement.innerText = "ada pesan singkat buat kamu sayang";
    setInterval(createHeart, 400);
});

document.getElementById('cake-wrapper').addEventListener('click', () => {
    const candle = document.getElementById('candle');
    if (!candle.classList.contains('extinguished')) {
        candle.classList.add('extinguished');
        document.getElementById('instruction').innerText = "Yeay! Make a wish... ✨";
        typedTextElement.innerText = "";

        // Speed sedikit lebih cepat untuk pesan pembuka
        typeWriter(PESAN_SINGKAT, typedTextElement, 40, () => {
            startFireworks();
            setTimeout(() => {
                nextToP2.classList.remove('hidden');
                nextToP2.style.animation = "fadeIn 1s";
            }, 1000);
        });
    }
});

nextToP2.addEventListener('click', () => {
    page1.style.opacity = "0";
    setTimeout(() => {
        page1.classList.add('hidden');
        page2.classList.remove('hidden');
        page2.style.opacity = "1";
    }, 500);
});

// Fitur No Button yang kabur
noButton.addEventListener('mouseover', moveButton);
noButton.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });

function moveButton() {
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;
    noButton.style.position = 'fixed';
    noButton.style.left = Math.random() * maxX + 'px';
    noButton.style.top = Math.random() * maxY + 'px';
}

document.getElementById('yesButton').addEventListener('click', () => {
    alert("Tium dulu gaciiii! 😘");
    page2.classList.add('hidden');
    page3.classList.remove('hidden');

    // Speed lebih pelan agar lebih emosional
    typeWriter(SURAT_PANJANG, longMessageElement, 55, () => {
        document.getElementById('last-btn').classList.remove('hidden');
    });
});

function createHeart() {
    const h = document.createElement('div');
    const colors = ['❤️', '💖', '💗', '💕', '✨'];
    h.innerHTML = colors[Math.floor(Math.random() * colors.length)];
    h.className = 'heart-fall';
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = Math.random() * 20 + 20 + 'px';
    h.style.animationDuration = Math.random() * 3 + 2 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5000);
}

// Fireworks Engine
let particles = [];
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;

function startFireworks() {
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.y += p.vy; p.x += p.vx; p.alpha -= 0.01;
            ctx.fillStyle = `rgba(255,100,150,${p.alpha})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
            if (p.alpha <= 0) particles.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }
    setInterval(() => {
        const x = Math.random() * canvas.width, y = Math.random() * canvas.height / 2;
        for (let i = 0; i < 40; i++) particles.push({ x, y, vx: Math.random() * 6 - 3, vy: Math.random() * 6 - 3, alpha: 1 });
    }, 800);
    animate();
}