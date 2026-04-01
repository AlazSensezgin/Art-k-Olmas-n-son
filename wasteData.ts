
import type { WasteItem } from '../types';

export const wasteData: WasteItem[] = [
    // Mutfak Atıkları
    { name: "Armut Koçanı", category: "Mutfak Atıkları", ideas: ["Komposta atarak doğal gübreye dönüştür.", "Kurutup oda kokusu karışımına (potpourri) ekle.", "Küçük kuşlar için doğaya bırak — yem olarak kullanılır."] },
    { name: "Muz Kabuğu", category: "Mutfak Atıkları", ideas: ["Bitki yapraklarını parlatmak için kullan.", "Toprağa gömüp doğal potasyum gübresi yap.", "Sivrisinek kovucu olarak sirke ile karıştır."] },
    { name: "Yumurta Kabuğu", category: "Mutfak Atıkları", ideas: ["Blender’da toz haline getirip kalsiyum desteği olarak bitkilere ekle.", "Tencere dibindeki yanıkları ovmak için doğal aşındırıcı.", "Fideleri dikmek için minik saksı olarak kullan."] },
    { name: "Kahve Telvesi", category: "Mutfak Atıkları", ideas: ["Cilt peelingi yap (zeytinyağıyla karıştır).", "Kötü kokuları emmesi için buzdolabına koy.", "Toprağa serpip böcekleri uzak tut."] },
    { name: "Çay Poşeti", category: "Mutfak Atıkları", ideas: ["Göz altı şişliklerini azaltmak için soğutup uygula.", "Ayakkabı veya buzdolabı kokusunu gidermek için koy.", "Bitki sulamasında hafif gübre olarak kullan."] },
    { name: "Ekmek Artığı", category: "Mutfak Atıkları", ideas: ["Kurutup galeta unu yap.", "Kuşlara yem olarak ver.", "Sirke tuzağıyla mutfak sineklerini yakalamak için kullan."] },
    { name: "Soğan Kabuğu", category: "Mutfak Atıkları", ideas: ["Doğal kumaş boyası yap.", "Bitkiler için mineral kaynağı (kaynatıp suyu ile sula).", "Saç rengi koyulaştırıcı doğal karışım olarak değerlendir."] },
    { name: "Patates Kabuğu", category: "Mutfak Atıkları", ideas: ["Yüzeylerdeki pas lekelerini ovmak için kullan.", "Fırınlayıp çıtır atıştırmalık yap.", "Kompost malzemesi olarak ekle."] },
    { name: "Havuç Kabuğu", category: "Mutfak Atıkları", ideas: ["Sebze suyu veya çorba yapımında değerlendir.", "Kurutup toz haline getirip baharat gibi kullan.", "Evcil hayvanlara (tavşan, hamster) atıştırmalık olarak ver."] },
    { name: "Elma Kabuğu", category: "Mutfak Atıkları", ideas: ["Elma kabuğu çayı yap.", "Sirke üretiminde kullan.", "Kurutup aromatik potpourri karışımına ekle."] },
    { name: "Limon Kabuğu", category: "Mutfak Atıkları", ideas: ["Kabartma tozuyla karıştırıp doğal yüzey temizleyici.", "Kurutup çay veya tatlılarda aroma olarak kullan.", "Buz kalıbına koyup dondurarak limonlu buz yap."] },
    { name: "Portakal Kabuğu", category: "Mutfak Atıkları", ideas: ["Sirkede bekletip doğal temizlik spreyi yap.", "Şekerleyip tatlılarda kullan.", "Lavanta ile karıştırıp oda kokusu torbası yap."] },
    { name: "Muz Sapı", category: "Mutfak Atıkları", ideas: ["Bitkiler için potasyumca zengin komposta ekle.", "Kurutup doğal ip olarak kullan.", "Ev yapımı boya fırçası sapı olarak değerlendir."] },

    // Kağıt ve Karton
    { name: "Gazete Kâğıdı", category: "Kağıt ve Karton", ideas: ["Camları iz bırakmadan silmek için kullan.", "Paketleme ve kırılacak eşya koruması için.", "Kompostta karbon kaynağı olarak."] },
    { name: "Karton Kutu", category: "Kağıt ve Karton", ideas: ["Çekmece düzenleyici kutular yap.", "Çocuklar için el işi malzemesi olarak kullan.", "Geri dönüşüme hazırlamak için düzleştir."] },
    { name: "Kağıt Havlu Rulosu", category: "Kağıt ve Karton", ideas: ["Kabloları düzenlemek için kullan.", "Tohum çimlendirme tüpü yap.", "Kalemlik veya küçük el işi projesi."] },
    { name: "Eski Kitap / Dergi", category: "Kağıt ve Karton", ideas: ["Kolaj veya tablo süsü olarak kes-yapıştır projelerinde kullan.", "Sayfalarını zarflara dönüştür.", "Raf süsü veya vintage dekor malzemesi olarak değerlendir."] },

    // Plastik
    { name: "Plastik Şişe", category: "Plastik", ideas: ["Küçük saksılara dönüştür.", "Sulama sistemi yapmak için (delik aç, toprağa göm).", "Kalemlik veya organizer yap."] },
    { name: "Plastik Kapaklar", category: "Plastik", ideas: ["Renkli oyun/öğretici malzeme (çocuklar için).", "Minik saksı altlığı.", "El işi süslemelerinde kullan."] },
    { name: "Deterjan Şişesi", category: "Plastik", ideas: ["Bahçe sulama kabı yap (delik aç).", "Sıvı sabun doldurmak için kullan.", "Kuş yemliği oluştur."] },

    // Cam ve Metal
    { name: "Cam Kavanoz", category: "Cam ve Metal", ideas: ["Baharat veya bakliyat saklama kabı.", "Mumluk yap.", "Mini teraryum oluştur."] },
    { name: "Alüminyum Folyo", category: "Cam ve Metal", ideas: ["Makas bileylemek için katlayıp kes.", "Fırın ızgarasını parlatmak için kullan.", "Elektrik tasarrufu için radyatör arkasına yerleştir."] },
    { name: "Eski Tava/Tencere", category: "Cam ve Metal", ideas: ["Saksı veya bahçe dekoruna dönüştür.", "Kapak kısmını duvar saati yap.", "Kedi-köpek mama kabı olarak kullan."] },
    { name: "Cam Şişe", category: "Cam ve Metal", ideas: ["Mumluk veya dekoratif vazo.", "Işık dizisiyle lamba yap.", "Soğuk su şişesi olarak kullan."] },

    // Tekstil
    { name: "Eski Tişört", category: "Tekstil", ideas: ["Temizlik bezi olarak kesip kullan.", "Yastık kılıfı veya torba dikebilirsin.", "Evcil hayvan yatağı içi dolgusu yap."] },
    { name: "Eski Çorap", category: "Tekstil", ideas: ["Toz bezi veya mob temizlik pedi olarak kullan.", "Sıcak kompres torbası yap (pirinç doldur, mikrodalgada ısıt).", "Küçük eşyalar için paketleme koruması."] },
    { name: "Eski Havlu", category: "Tekstil", ideas: ["Banyo paspası dik.", "Temizlik bezi olarak kes.", "El yapımı bez torba astarı olarak kullan."] },

    // Diğer
    { name: "Eski Ampul", category: "Diğer", ideas: ["İçini boşaltıp mini vazo yap.", "Noel süsü olarak değerlendir.", "Minyatür ekosistem (mini bitki) yerleştir."] },
    { name: "Diş Fırçası", category: "Diğer", ideas: ["Musluk aralarını veya ayakkabı tabanlarını temizle.", "Saç boyası fırçası olarak kullan.", "Klavye temizliği için ideal."] },
    { name: "CD / DVD", category: "Diğer", ideas: ["Bahçede kuş korkutucu olarak as.", "Renkli duvar süsü yap.", "Altını mumluk olarak değerlendir."] },
    { name: "Şarap Mantarı", category: "Diğer", ideas: ["Anahtarlık veya iğne yastığı yap.", "Saksı altlığı olarak kullan.", "Mini pano oluşturmak için birleştir."] },
    { name: "Pil (Boş)", category: "Diğer", ideas: ["Geri dönüşüm kutusuna ayrı topla (asla çöpe atma).", "Sanat projesinde ağırlık/destek olarak kullan.", "Geri dönüşüm merkezinde enerjiye dönüştürülür."] },
    { name: "Eski Mum Artığı", category: "Diğer", ideas: ["Yeni mum yapmak için erit.", "Fermuar yağlamak için kullan.", "Ahşap çekmecelerin kayganlığı için sür."] }
];
