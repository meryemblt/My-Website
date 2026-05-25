/* 1. DOMContentLoaded Olayı:
   Tarayıcının HTML belgesini tamamen indirip DOM ağacını bellekte 
   başarıyla inşa ettiğinden emin olana kadar bekleriz. 
   Bu, mühendislikte "race condition" (yarış durumu) hatalarını önler.
*/
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistem Başlatıldı: DOM ağacı hazır.");

    /* 2. DOM Sorgusu (Querying):
       Sayfadaki tüm '.project-card' sınıfına sahip elemanları bulup 
       bir NodeList (Düğüm Listesi) veri yapısı olarak değişkene atıyoruz.
    */
    const projectCards = document.querySelectorAll('.project-card');

    /* 3. İterasyon (Döngü) ve Olay Dinleyici (Event Listener) Ataması:
       Elde ettiğimiz listedeki her bir kart için bir 'click' (tıklama) 
       algılayıcısı tanımlıyoruz.
    */
    projectCards.forEach((card) => {
        
        // Farenin imlecini bir butona dönüştürerek tıklanabilir olduğunu hissettiriyoruz
        card.style.cursor = 'pointer'; 

        card.addEventListener('click', () => {
            // Tıklanan kartın içindeki 'h4' (Proje Başlığı) metnini çekiyoruz
            const projectName = card.querySelector('h4').innerText;
            
            // Kullanıcıya bir geri bildirim penceresi açıyoruz
            alert(`Sistem Mesajı: "${projectName}" projesi seçildi.\n\nİlerleyen aşamalarda buraya GitHub API entegrasyonu kurarak canlı verileri (commit sayıları, yıldızlar) doğrudan ekrana yansıtabiliriz!`);
        });
    });
    // --- Karanlık Tema Algoritması ---
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn.querySelector('i');

    themeBtn.addEventListener('click', () => {
        // body etiketinde 'dark-theme' sınıfı yoksa ekler, varsa çıkarır (toggle)
        document.body.classList.toggle('dark-theme');
        
        // İkonu durumuna göre Ay (Moon) veya Güneş (Sun) yaparız
        if(document.body.classList.contains('dark-theme')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });
});