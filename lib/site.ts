export const SITE_NAME = "Sapanca Jilon Villa";

export const WHATSAPP_URL = "https://wa.me/message/XHGSPS7RZMANC1";

export const MAPS_URL = "https://maps.google.com/?q=40.660976,30.271610";

export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=40.660976,30.271610&z=15&hl=tr&output=embed";

export const COORDS = { lat: "40.660976", lng: "30.271610" } as const;

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/* Galeri sırası: gece çekimleri (havuz + LED çatı şeridi) öne */
export const GALLERY: Photo[] = [
  {
    src: "/assets/villa-simetrik.jpg",
    width: 1085,
    height: 1600,
    alt: "Gece aydınlatmalı A-frame villa ve ısıtmalı özel havuz, çatı LED şeridi",
    caption: "Gece, çatı hattı ve havuz",
  },
  {
    src: "/assets/dis-cephe-havuz.jpg",
    width: 1873,
    height: 2560,
    alt: "Sapanca Jilon Villa ön cephe, ahşap A-frame ve turkuaz havuz gece görünümü",
    caption: "Ön cephe — akşam ışıkları",
  },
  {
    src: "/assets/selale-detay.jpg",
    width: 1067,
    height: 1600,
    alt: "Havuzun paslanmaz çelik şelalesinden dökülen su, gece detay çekimi",
    caption: "Şelaleli havuz detayı",
  },
  {
    src: "/assets/gece-genel.jpg",
    width: 1067,
    height: 1600,
    alt: "Bahçe ve havuzuyla gece aydınlatmalı A-frame bungalov genel görünüm",
    caption: "Villa ve özel bahçe",
  },
  {
    src: "/assets/sezlong-gece.jpg",
    width: 1067,
    height: 1600,
    alt: "Havuz kenarında şezlonglar ve şemsiye, duvar aplikleriyle gece ambiyansı",
    caption: "Şezlong alanı, gece",
  },
  {
    src: "/assets/havuz-bahce-manzara.jpg",
    width: 1248,
    height: 1600,
    alt: "Havuzdan bahçeye ve uzaktaki Sapanca ışıklarına bakış",
    caption: "Havuzdan manzaraya",
  },
  {
    src: "/assets/gece-aci.jpg",
    width: 1067,
    height: 1600,
    alt: "A-frame villanın gece açılı çekimi, aydınlatılmış çatı ve havuz",
    caption: "Geceye açılan cephe",
  },
  {
    src: "/assets/sezlong-havuz.jpg",
    width: 1067,
    height: 1600,
    alt: "Havuz merdiveni ve şezlonglarla gece havuz başı",
    caption: "Havuz başı",
  },
  {
    src: "/assets/giris-patikasi.jpg",
    width: 1067,
    height: 1600,
    alt: "Aplik ışıklarıyla aydınlatılmış taş giriş patikası ve çiçekler",
    caption: "Giriş patikası",
  },
  {
    src: "/assets/villa-panorama.jpg",
    width: 1067,
    height: 1600,
    alt: "Villa, havuz ve şezlong alanının geniş açılı gece görünümü",
    caption: "Geniş açı — gece",
  },
  {
    src: "/assets/havadan-gece.jpg",
    width: 900,
    height: 1600,
    alt: "Sapanca Jilon Villa'nın gece havadan görünümü, havuz ve bahçe aydınlatması",
    caption: "Havadan, gece",
  },
];

export const INTERIOR_PHOTOS = {
  loftMimari: {
    src: "/assets/loft-mimari.jpg",
    width: 1067,
    height: 1600,
    alt: "A-frame çatı katı: ahşap tavan, siyah çelik korkuluklar ve loft yatak odası",
  },
  loftYatak: {
    src: "/assets/loft-yatak-odasi.jpg",
    width: 1067,
    height: 1600,
    alt: "Klimalı loft yatak odası, ahşap duvarlar ve Sapanca Jilon Villa oymalı başlık",
  },
  yatakDetay: {
    src: "/assets/yatak-detay.jpg",
    width: 1067,
    height: 1600,
    alt: "Yatak başlığındaki Sapanca Jilon Villa oyması ve pamuklu nevresim detayı",
  },
  banyo: {
    src: "/assets/banyo.jpg",
    width: 1200,
    height: 1600,
    alt: "Mermer dokulu modern banyo, siyah çerçeveli duşakabin ve yuvarlak ayna",
  },
} as const;
