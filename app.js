
//önce sayfadaki elemanları (değişkenleri) bulacağız
//HTML'de id'ler tanımladık <button id="menuBtn"> ve <nav id="mobileMenu">

const btn=document.getElementById('menuBtn'); // ☰ butonu
const panel = document.getElementById('mobileMenu'); //tam ekran menü paneli



//panel içindeki tüm <a> linklerini bulalım simdi (tıklayınca kapatmak için)
 const links=panel ? panel.querySelectorAll('a'):[];

 //Güvenlik kontrolü olacak (guard)
//eğer HTML'de id isimleri yanlışsa ve script çok erken yüklendiyse
//btn ya da panel 'null' olabilir. bunu erken fark edebilmek için:
if(!btn || !panel){
    console.error('menuBtn veya mobileMenu bulunamadı. id kontrol et');
    //devam etmek gereksiz yine de script çökmeyip sessiz kalsın
}

//yardımcı(utility) fonksiyonlar
//panel açıkmı? -> 'open' sınıfı var mı diye bakacağızz burda

function isOpen()
{
    return panel.classList.contains('open');
}

/**
 * paneli aç:
 * - .open sınıfnı ekler (CSS paneli ekrana kaydırır)
 * - body'ye .no-scroll ekler (arka plan kayması)
 * - aria-* öznitelikleriyle durumu ekran okuyucuya anlatır
 */

function openMenu()
{
    panel.classList.add('open');
    document.body.classList.add('no-scroll');
    btn.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    if(DEBUG) console.log('menu: OPEN');
}

/**Paneli kapat
 * - .open sınıfını kaldırır
 * - body'den .no-scroll kaldırır
 * - aria-* öznitekliklerini kapalı duruma çeker
 * - kullanıcı deneyimi için odağı butona geri verir
 */

function closeMenu()
{
    panel.classList.remove('open');
    document.body.classList.remove('no-scroll');
    btn.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden','true');
    btn.focus(); //erişilebilirlik esc veya linkle kapatınca focus kaybolmasın
    if(DEBUG) console.log('menu: CLOSE');
}

/**
 * aç-kapa fonksiyonumuz:
 * eğer açıksa kapat kapalıysa aç
 */

function toggleMenu()
{
    if(isOpen()){
        closeMenu();
    }
    else{
        openMenu();
    }
}

//OLAYLAR 
//☰ butonunda tıklayınca aç/kapat
btn.addEventListener('click' , toggleMenu);

//klavyeden ESC'ye basılırsa(sadece açıksa) kapat
document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && isOpen()){
        closeMenu();
    }
});

//menüdeki herhangi bir linke tıklayınca paneli kapat
links.forEach((a)=> a.addEventListener('click', closeMenu));

//sayfaya girişte kapalı olsun
closeMenu();