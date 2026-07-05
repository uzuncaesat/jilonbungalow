import Image from "next/image";
import { INTERIOR_PHOTOS } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Interior() {
  const { loftMimari, loftYatak, yatakDetay, banyo } = INTERIOR_PHOTOS;

  return (
    <section
      id="icmekan"
      className="scroll-mt-24 border-y border-cream/10 bg-coal/60 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          numeral="IV."
          eyebrow="İç Mekan"
          title={
            <>
              İçerisi de dışarısı kadar{" "}
              <em className="font-light italic text-amber-bright">özel.</em>
            </>
          }
          lead="Kapı kapandığında sizi ahşabın sıcaklığı karşılar. Çatı katındaki klimalı loft yatak odasından mermer dokulu banyoya, her metrekare aynı özenle düşünüldü."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-12 md:gap-5">
          {/* Büyük kare: loft mimarisi */}
          <Reveal className="md:col-span-7" y={36}>
            <figure className="group relative overflow-hidden rounded-[4px]">
              <Image
                src={loftMimari.src}
                alt={loftMimari.alt}
                width={loftMimari.width}
                height={loftMimari.height}
                sizes="(min-width: 768px) 55vw, 92vw"
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-5 left-5 font-display text-sm font-light italic text-cream/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
                A-frame çatı katı — siyah çelik &amp; çam
              </figcaption>
            </figure>
          </Reveal>

          {/* Sağ sütun: yatak + banyo */}
          <div className="grid gap-4 md:col-span-5 md:gap-5">
            <Reveal delay={0.12} y={36}>
              <figure className="group relative overflow-hidden rounded-[4px]">
                <Image
                  src={loftYatak.src}
                  alt={loftYatak.alt}
                  width={loftYatak.width}
                  height={loftYatak.height}
                  sizes="(min-width: 768px) 38vw, 92vw"
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-5 left-5 font-display text-sm font-light italic text-cream/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
                  Klimalı loft yatak odası
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.2} y={36}>
              <figure className="group relative overflow-hidden rounded-[4px]">
                <Image
                  src={banyo.src}
                  alt={banyo.alt}
                  width={banyo.width}
                  height={banyo.height}
                  sizes="(min-width: 768px) 38vw, 92vw"
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-5 left-5 font-display text-sm font-light italic text-cream/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
                  Mermer dokulu modern banyo
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Alıntı + detay görseli */}
        <div className="mt-16 grid items-center gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7" delay={0.05}>
            <blockquote className="max-w-xl">
              <p className="font-display text-2xl font-light leading-snug text-cream md:text-[2rem]">
                &ldquo;Çatının eğimi altında, ahşap kokusuyla uyanmak…
                Başlıktaki oymaya kadar{" "}
                <em className="italic text-amber-bright">her detay Jilon</em>
                &rdquo;
              </p>
              <p className="mt-6 text-base leading-relaxed text-sand">
                Loft kata çıkan merdiven sizi villanın en sakin köşesine
                taşır: klima konforunda, yumuşak pamuklu nevresimler ve
                yatak başlığına elle işlenmiş &ldquo;Sapanca Jilon
                Villa&rdquo; oymasıyla. Alt katta ise donanımlı mutfağı ve
                oturma alanıyla ev sıcaklığı sürer.
              </p>
            </blockquote>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.15} y={36}>
            <figure className="overflow-hidden rounded-[4px] border border-cream/10">
              <Image
                src={yatakDetay.src}
                alt={yatakDetay.alt}
                width={yatakDetay.width}
                height={yatakDetay.height}
                sizes="(min-width: 768px) 38vw, 92vw"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
