# Sapanca Jilon Villa — Tanıtım Sitesi

Göl manzaralı lüks A-frame bungalov için tek sayfalık, premium tanıtım sitesi.

**Teknolojiler:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion

## Yerelde çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Vercel'e deploy (sıfır config)

1. GitHub'da boş bir repo oluşturun ve projeyi push'layın:

   ```bash
   git init
   git add .
   git commit -m "Sapanca Jilon Villa sitesi"
   git remote add origin https://github.com/KULLANICI/jilon-villa.git
   git push -u origin main
   ```

2. [vercel.com](https://vercel.com) → **Add New → Project** → GitHub reposunu seçin.
3. Framework otomatik olarak **Next.js** algılanır — hiçbir ayar değiştirmeden **Deploy**'a basın.
4. Yayına girince `app/layout.tsx` içindeki `SITE_URL` sabitini gerçek alan adınızla güncelleyin (SEO/Open Graph için).

> Alternatif (repo olmadan): `npm i -g vercel && vercel` komutuyla klasörden direkt deploy edilebilir.

## Medya

- Tüm görseller ve video `public/assets/` içindedir (dosya adlarında Türkçe karakter yoktur).
- `giris.mp4` — hero videosu (orijinal 72 MB'lık kayıttan 1080×1920, sessiz, ~11 MB'a sıkıştırıldı; `poster.jpg` ile açılır).
- `og.jpg` — sosyal medya paylaşım görseli (1200×630).
- Kökteki `giriş.mp4` ve `WhatsApp Image*.jpeg` dosyaları yalnızca kaynak arşividir; site bunları kullanmaz.

## İletişim bağlantıları

- WhatsApp: `https://wa.me/message/XHGSPS7RZMANC1` (tüm butonlar + sabit buton)
- Konum: `https://maps.google.com/?q=40.660976,30.271610` (Yol Tarifi Al + harita embed'i)

Bağlantıları değiştirmek için tek dosya yeterli: `lib/site.ts`.
