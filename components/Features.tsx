import type { ComponentType, SVGProps } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import {
  IconAc,
  IconGarden,
  IconGuests,
  IconKey,
  IconLake,
  IconPoolHeat,
  IconShower,
  IconWaterfall,
} from "./icons";

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: IconLake,
    title: "Göl Manzarası",
    desc: "Sapanca Gölü'ne hakim yamaçta, ufka açılan bir cephe.",
  },
  {
    icon: IconGuests,
    title: "6 Kişilik Kapasite",
    desc: "Aileniz ya da en yakınlarınızla rahat bir konaklama.",
  },
  {
    icon: IconPoolHeat,
    title: "Isıtmalı Özel Havuz",
    desc: "Dört mevsim sıcak su; kışın bile buharı üstünde.",
  },
  {
    icon: IconWaterfall,
    title: "Şelaleli Havuz",
    desc: "Paslanmaz şelalenin sesi eşliğinde akşam yüzüşleri.",
  },
  {
    icon: IconAc,
    title: "Klimalı Loft Yatak Odası",
    desc: "Ahşap çatı katında her mevsim ideal uyku konforu.",
  },
  {
    icon: IconGarden,
    title: "Özel Bahçe & Şezlong",
    desc: "Çevrili bahçe, şezlonglar ve gölgeli dinlenme alanı.",
  },
  {
    icon: IconShower,
    title: "Modern Banyo",
    desc: "Mermer dokular, siyah armatürler, ferah duş alanı.",
  },
  {
    icon: IconKey,
    title: "Size Özel Kullanım",
    desc: "Başka misafir yok; anahtar teslim mahremiyet.",
  },
];

export default function Features() {
  return (
    <section id="ozellikler" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          numeral="II."
          eyebrow="Özellikler"
          title={
            <>
              Konforun{" "}
              <em className="font-light italic text-amber-bright">sessiz</em>{" "}
              detayları.
            </>
          }
          lead="Lüks; gösterişte değil, iyi düşünülmüş ayrıntılarda saklı. Jilon Villa'nın her köşesi, kendinizi evinizden de rahat hissetmeniz için tasarlandı."
        />

        <Reveal delay={0.15} className="mt-16">
          <ul className="grid gap-px overflow-hidden rounded-[4px] border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <li
                key={feature.title}
                className="group bg-night p-7 transition-colors duration-300 hover:bg-coal md:p-8"
              >
                <div className="flex items-start justify-between">
                  <feature.icon className="h-7 w-7 text-amber transition-colors duration-300 group-hover:text-amber-bright" />
                  <span className="font-display text-sm font-light italic text-sand/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-cream">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sand">
                  {feature.desc}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
