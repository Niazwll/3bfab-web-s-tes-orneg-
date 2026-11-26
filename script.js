
var diller = {
    en: {
        "slayt1-baslik": "High Precision 3D Printers!",
        "slayt1-alt": "Custom 3D printers customized for the dental and jewelery industry.",
        "slayt2-baslik": "Professional Materials!",
        "slayt2-alt": "3D Printing Resin for Jewelry and Dental Production!",
        "buton-kesfet": "Explore more"
    },
    tr: {
        "slayt1-baslik": "Yüksek Hassasiyetli 3D Yazıcılar!",
        "slayt1-alt": "Dental ve mücevher sektörü için özelleştirilmiş 3D yazıcılar.",
        "slayt2-baslik": "Profesyonel Malzemeler!",
        "slayt2-alt": "Mücevher ve Dental Üretim için 3D Yazıcı Reçineleri!",
        "buton-kesfet": "Daha fazlasını keşfet"
    }
};

var dilSecenekleri = document.querySelectorAll(".dil-secenek");
var dilKod = document.querySelector(".dil-kod");
var dilDropdown = document.querySelector(".dil-dropdown");

dilSecenekleri.forEach(function(buton) {
    buton.onclick = function(e) {
        e.preventDefault();
        var secilenDil = buton.getAttribute("data-lang");

        document.querySelectorAll("[data-dil]").forEach(function(el) {
            var anahtar = el.getAttribute("data-dil");
            if (diller[secilenDil][anahtar]) {
                el.innerText = diller[secilenDil][anahtar];
            }
        });

        dilKod.innerText = secilenDil.toUpperCase();
        dilDropdown.classList.remove("acik");
    };
});

// Mobilde globe ikonuna tıklayınca dil menüsünü aç/kapat
document.querySelector(".dil-kutusu").onclick = function(e) {
    e.preventDefault();
    dilDropdown.classList.toggle("acik");
};


var slaytlar = document.querySelectorAll(".slayt"); // Sayfadaki tüm slayt görsellerini listeye toplar
var siradaki = 0; // Ekranda anlık duran slaytın numarasını hafızada tutan sayaç

// Sayfa ilk açıldığında slayt içi yazıları/butonları görünmez ve gızlenır
slaytlar.forEach(function(slayt) {
    var elemanlar = slayt.querySelectorAll(".ana-gorsel-yazi h1, .ana-gorsel-yazi h4, .ana-gorsel-yazi .dugme");
    elemanlar.forEach(function(el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(50px)";
        el.style.transition = "all 0.7s cubic-bezier(0.25, 1, 0.5, 1)";
    });
});

// Numarası verilen slaytı ekrana getiren, eski slaytı gizleyen ve yazıları sırayla fırlatan ana fonksiyon
function goster(no) {
    // Ekrandan giden eski slaytın yazılarını bir sonraki tur için tekrar aşağı itip gizler
    var eskiElemanlar = slaytlar[siradaki].querySelectorAll(".ana-gorsel-yazi h1, .ana-gorsel-yazi h4, .ana-gorsel-yazi .dugme");
    eskiElemanlar.forEach(function(el) { el.style.opacity = "0"; el.style.transform = "translateY(50px)"; });

    slaytlar[siradaki].classList.remove("aktif"); // Eski slaytı gizler
    siradaki = (no + slaytlar.length) % slaytlar.length; // Listenin sonuna gelince otomatik başa dönmesini sağlar
    slaytlar[siradaki].classList.add("aktif"); // Yeni slaytı ekrana getirir

    // Yeni gelen slaytın elemanlarını sırayla (gecikmeli) yukarı süzerek görünür yapar
    var h1 = slaytlar[siradaki].querySelector(".ana-gorsel-yazi h1");
    var h4 = slaytlar[siradaki].querySelector(".ana-gorsel-yazi h4");
    var dugme = slaytlar[siradaki].querySelector(".ana-gorsel-yazi .dugme");

    setTimeout(function() { if(h1) { h1.style.opacity = "1"; h1.style.transform = "translateY(0)"; } }, 150); // Önce başlık
    setTimeout(function() { if(h4) { h4.style.opacity = "1"; h4.style.transform = "translateY(0)"; } }, 350); // Sonra alt başlık
    setTimeout(function() { if(dugme) { dugme.style.opacity = "1"; dugme.style.transform = "translateY(0)"; } }, 550); // En son buton
}

document.addEventListener("DOMContentLoaded", function() {
    goster(0); // Sayfa tamamen hazır olduğunda ilk slaytı başlatır

    // Sayfada aşağı kaydırıldıkça hareket edecek tüm alt kutuları ve bölümleri seçer
    var digerElemanlar = document.querySelectorAll(".sutun, .kart, .sayi-kutu, .ozellik, .bolum-baslik, .iletisim-kutu, footer p, #hakkimizda h3");
    
    // elemanları gizler
    digerElemanlar.forEach(function(el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(90px)";
        el.style.transition = "opacity 1s cubic-bezier(0.25, 1, 0.5, 1), transform 1s cubic-bezier(0.25, 1, 0.5, 1)";
    });

    // Elemanlar ekran sınırına girdikçe onları yukarı fırlatıp canlandıran tarayıcı gözlemcisi
    var gozlemci = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                gozlemci.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 }); // Elemanın %10'u ekranda belirdiği an animasyon tetiklenir

    digerElemanlar.forEach(function(el) { gozlemci.observe(el); }); // Gözlemciyi tüm elemanlara bağlar
});


document.getElementById("ileri").onclick = function () { goster(siradaki + 1); };
document.getElementById("geri").onclick = function () { goster(siradaki - 1); };


setInterval(function () { goster(siradaki + 1); }, 5000);

var yukariCikBtn = document.getElementById("yukari-cik");

// Sayfa aşağı kaydırıldıkça çalışır; 300px geçilirse sağ alttaki oku gösterir, yoksa gizler
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        yukariCikBtn.classList.add("goster");
    } else {
        yukariCikBtn.classList.remove("goster");
    }
};

// Sağ alttaki oka tıklandığında sayfayı yumuşak ve akıcı bir şekilde en tepeye geri kaydırır
yukariCikBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};



var menuBtn = document.getElementById("menu-btn");
var anaMenu = document.getElementById("ana-menu");

menuBtn.onclick = function() {
    anaMenu.classList.toggle("acik");
    var ikon = menuBtn.querySelector("i");
    ikon.className = anaMenu.classList.contains("acik")
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
};

// Menüde bir linke tıklayınca menü kapansın
anaMenu.querySelectorAll("a").forEach(function(a) {
    a.addEventListener("click", function() {
        anaMenu.classList.remove("acik");
        menuBtn.querySelector("i").className = "fa-solid fa-bars";
    });
});