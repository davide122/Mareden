"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Flower2,
  Leaf,
  MapPin,
  Moon,
  ShieldCheck,
  TreePine,
  Zap,
} from "lucide-react";

const asset = (path: string) => encodeURI(path);

const heroPhotos = {
  main: "/beb/Foto B&B/20260517_180146.jpg",
  sideTop: "/beb/Beb verticale/20260527_132142.jpg",
  sideBottom: "/beb/Beb verticale/20260527_133248.jpg",
};

const structurePhotos = [
  {
    icon: Flower2,
    title: "La Struttura",
    description:
      "Una casa contemporanea dal carattere pulito, con legno, luce e spazi esterni pensati per rallentare davvero.",
    image: "/beb/Foto B&B/20260517_170707.jpg",
  },
  {
    icon: Leaf,
    title: "Il Giardino",
    description:
      "Verde, silenzio e dettagli botanici accompagnano l'esperienza senza rubare la scena al soggiorno e alle camere.",
    image: "/beb/Foto B&B/20260517_182236.jpg",
  },
];

const suites = [
  {
    eyebrow: "Suite Principale",
    title: "Suite con terrazza",
    description:
      "La camera piu scenografica di MarEden. Volumi ampi, atmosfera rilassata e una terrazza privata che prolunga l'esperienza verso l'esterno.",
    features: ["Terrazza privata", "Atmosfera esclusiva", "Design contemporaneo", "Relax totale"],
    accent: "text-neon-green",
    accentSoft: "text-neon-green/55",
    badge: "Terrazza & privacy",
    image: "/beb/Suite  con terrazza/20260517_174724.jpg",
    gallery: [
      "/beb/Suite  con terrazza/20260517_173320.jpg",
      "/beb/Suite  con terrazza/20260517_174337.jpg",
      "/beb/Suite  con terrazza/20260517_175621.jpg",
      "/beb/Suite  con terrazza/20260517_175253.jpg",
      "/beb/Suite  con terrazza/20260517_174247.jpg",
    ],
    idealFor: "Chi vuole il soggiorno piu iconico e riservato della struttura.",
    atmosphere: "Ampia, scenografica, luminosa.",
    quickFacts: ["Terrazza privata", "Maggiore privacy", "Spazio piu ampio"],
    icon: Zap,
    reverse: false,
  },
  {
    eyebrow: "Vista Mare",
    title: "Matrimoniale Deluxe con balcone e vista mare",
    description:
      "Una camera luminosa e curata, perfetta per chi desidera il comfort di un ambiente elegante con affaccio aperto e atmosfera mediterranea.",
    features: ["Balcone vista mare", "Linee pulite", "Materiali naturali", "Comfort premium"],
    accent: "text-neon-blue",
    accentSoft: "text-neon-blue/55",
    badge: "Balcone panoramico",
    image: "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_190006.jpg",
    gallery: [
      "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_184953.jpg",
      "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_185722.jpg",
      "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_190217.jpg",
      "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_190400.jpg",
      "/beb/Matrimoniale delux con Balcone e Vista Mare/20260517_184833.jpg",
    ],
    idealFor: "Chi desidera comfort premium, balcone e una sensazione piu aperta verso l'esterno.",
    atmosphere: "Mediterranea, elegante, ariosa.",
    quickFacts: ["Balcone vista mare", "Mood contemporaneo", "Comfort premium"],
    icon: Moon,
    reverse: true,
  },
  {
    eyebrow: "Essenziale & Luminosa",
    title: "Matrimoniale con vista mare e balcone",
    description:
      "Un rifugio intimo e rilassante per chi cerca una camera elegante, silenziosa e connessa con la luce e il paesaggio esterno.",
    features: ["Vista mare", "Balcone privato", "Silenzio", "Soggiorno di charme"],
    accent: "text-primary",
    accentSoft: "text-primary/55",
    badge: "Luce & quiete",
    image: "/beb/Matrimoniale con vista Mare e Balcone/20260517_183936.jpg",
    gallery: [
      "/beb/Matrimoniale con vista Mare e Balcone/20260517_182810.jpg",
      "/beb/Matrimoniale con vista Mare e Balcone/20260517_183651.jpg",
      "/beb/Matrimoniale con vista Mare e Balcone/20260517_184101.jpg",
      "/beb/Matrimoniale con vista Mare e Balcone/20260517_183510.jpg",
      "/beb/Matrimoniale con vista Mare e Balcone/20260517_183229.jpg",
    ],
    idealFor: "Chi cerca una camera di charme essenziale, luminosa e molto rilassante.",
    atmosphere: "Intima, silenziosa, pulita.",
    quickFacts: ["Vista mare", "Balcone privato", "Ottimo equilibrio qualita-prezzo"],
    icon: ShieldCheck,
    reverse: false,
  },
];

const commonGallery = [
  "/beb/Foto B&B/20260511_233815.jpg",
  "/beb/Foto B&B/20260515_221303.jpg",
  "/beb/Foto B&B/20260517_180042.jpg",
  "/beb/Foto B&B/20260517_182001.jpg",
  "/beb/Foto B&B/20260517_182202.jpg",
];

const verticalGallery = [
  "/beb/Beb verticale/20260527_124621.jpg",
  "/beb/Beb verticale/20260527_125530.jpg",
  "/beb/Beb verticale/20260527_130245.jpg",
  "/beb/Beb verticale/20260527_132733.jpg",
  "/beb/Beb verticale/20260527_133633.jpg",
];

const detailGallery = [
  "/detail_1.jpg",
  "/detail_3.jpg",
  "/detail_5.jpg",
  "/detail_8.jpg",
  "/detail_10.jpg",
  "/detail_12.jpg",
  "/detail_14.jpg",
  "/detail_17.jpg",
];

const navLinks = [
  { label: "Struttura", href: "#struttura" },
  { label: "Camere", href: "#camere" },
  { label: "Galleria", href: "#galleria" },
];

const Navbar = () => (
  <motion.nav
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
  >
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[1.8rem] border border-black/6 bg-white/82 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:gap-6 sm:rounded-full sm:px-7 sm:py-4">
      <a
        href="#top"
        className="min-w-0 shrink text-lg font-extrabold uppercase tracking-tighter text-black sm:text-2xl"
      >
        MarEden<span className="text-primary">.</span>
      </a>
      <div className="hidden items-center gap-8 md:flex">
        {navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-black/40 transition-colors hover:text-black"
          >
            {item.label}
          </a>
        ))}
      </div>
      <a
        href="#camere"
        className="shrink-0 rounded-full bg-black px-4 py-2 text-center text-[9px] font-bold uppercase tracking-[0.14em] text-white shadow-xl shadow-black/10 transition-transform hover:scale-105 active:scale-95 sm:px-8 sm:py-3 sm:text-[11px] sm:tracking-[0.2em]"
      >
        <span className="sm:hidden">Camere</span>
        <span className="hidden sm:inline">Scopri le camere</span>
      </a>
    </div>
  </motion.nav>
);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const collageY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden bg-white px-6 pb-16 pt-28 sm:px-10 sm:pb-24 sm:pt-36"
    >
      <div className="absolute inset-0 slat-pattern opacity-35" />
      <div className="absolute left-0 right-0 top-0 h-[36rem] bg-gradient-to-b from-mareden-green-soft/60 via-white/40 to-white" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div style={{ y: contentY }} className="max-w-2xl">
          <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-black/8 bg-white/80 px-4 py-2 backdrop-blur-xl">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-[9px] font-black uppercase tracking-[0.14em] text-black/45 sm:text-[10px] sm:tracking-[0.28em]">
              Porto Empedocle, vicino Scala dei Turchi
            </span>
          </div>

          <h1 className="text-balance text-[15vw] font-extrabold uppercase leading-[0.88] tracking-[-0.07em] text-black sm:text-[10vw] lg:text-[5.7rem]">
            Suite e camere di charme tra silenzio, natura e mare
          </h1>

          <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-black/55 sm:text-xl">
            MarEden e un rifugio pensato per chi cerca bellezza, quiete e un soggiorno che faccia davvero
            staccare. Camere curate, dettagli di design, esterni luminosi e atmosfera rilassata.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#camere"
              className="inline-flex w-full items-center justify-center rounded-full bg-black px-5 py-4 text-center text-[10px] font-black uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02] sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.24em]"
            >
              Guarda le camere
            </a>
            <a
              href="#galleria"
              className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-4 text-center text-[10px] font-black uppercase tracking-[0.14em] text-black/60 backdrop-blur-xl transition-colors hover:text-black sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.24em]"
            >
              Esplora la struttura
            </a>
          </div>
        </motion.div>

        <motion.div style={{ y: collageY }} className="relative">
          <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="relative overflow-hidden rounded-[2.6rem] bg-black shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
              <img
                src={asset(heroPhotos.main)}
                alt="Facciata e ingresso di MarEden"
                className="h-[28rem] w-full object-cover sm:h-[38rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="inline-flex max-w-full rounded-full bg-white/16 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-white backdrop-blur-xl sm:text-[10px] sm:tracking-[0.24em]">
                  Facciata, luce e carattere contemporaneo
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="overflow-hidden rounded-[2.2rem] bg-white shadow-[0_28px_70px_rgba(0,0,0,0.12)]">
                <img
                  src={asset(heroPhotos.sideTop)}
                  alt="Scorcio verticale della struttura"
                  className="h-56 w-full object-cover sm:h-[18rem]"
                />
              </div>
              <div className="overflow-hidden rounded-[2.2rem] bg-white shadow-[0_28px_70px_rgba(0,0,0,0.12)]">
                <img
                  src={asset(heroPhotos.sideBottom)}
                  alt="Dettaglio atmosferico degli spazi"
                  className="h-56 w-full object-cover sm:h-[18rem]"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              ["Camere vere", "Foto reali, atmosfera autentica"],
              ["Silenzio", "Spazi pensati per rallentare"],
              ["Posizione", "Mare, relax e punti iconici vicini"],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-[2rem] border border-black/6 bg-white/82 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl"
              >
                <div className="text-sm font-extrabold uppercase tracking-[0.18em] text-black">{title}</div>
                <div className="mt-2 text-sm leading-6 text-black/50">{text}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

function InfoCard({
  icon: Icon,
  title,
  description,
  image,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <motion.article whileHover={{ y: -8 }} className="apple-card group relative h-[34rem]">
      <img src={asset(image)} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/18 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
        <div className="mb-5 inline-flex rounded-2xl bg-white/12 p-3 backdrop-blur-xl">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="max-w-sm text-3xl font-extrabold tracking-tight text-white">{title}</h3>
        <p className="mt-3 max-w-md text-base leading-7 text-white/70">{description}</p>
      </div>
    </motion.article>
  );
}

const StructureSection = () => (
  <section id="struttura" className="section-container relative">
    <div className="absolute right-0 top-0 h-36 w-36 rotate-45 slat-pattern opacity-10 sm:h-64 sm:w-64" />

    <div className="mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
          La struttura
        </span>
        <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-black sm:text-7xl md:text-8xl">
          Un luogo da vivere, non solo da guardare
        </h2>
      </div>
      <p className="max-w-xl text-lg font-medium leading-8 text-black/50 sm:text-xl">
        L&apos;architettura, gli esterni, il verde e la luce raccontano subito il carattere di MarEden: curato,
        rilassante, contemporaneo e immerso nella quiete.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2">
      {structurePhotos.map((item) => (
        <InfoCard key={item.title} {...item} />
      ))}
    </div>
  </section>
);

function SuiteShowcase({
  suite,
}: {
  suite: (typeof suites)[number];
}) {
  const Icon = suite.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className={[
        "overflow-hidden rounded-[3rem] shadow-[0_40px_90px_rgba(0,0,0,0.12)]",
        "grid gap-0 border border-black/5",
        suite.reverse ? "lg:grid-cols-[0.88fr_1.12fr]" : "lg:grid-cols-[1.12fr_0.88fr]",
        suite.reverse ? "bg-white" : "bg-[#0b1411]",
      ].join(" ")}
    >
      <div className={suite.reverse ? "order-1 lg:order-2" : "order-1"}>
        <div className="relative h-[24rem] sm:h-[34rem]">
          <img src={asset(suite.image)} alt={suite.title} className="h-full w-full object-cover" />
          <div className={["absolute inset-0", suite.reverse ? "bg-gradient-to-t from-black/12 to-transparent" : "bg-gradient-to-t from-black/45 to-transparent"].join(" ")} />
          <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/22 px-4 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-white backdrop-blur-xl sm:left-8 sm:top-8">
            {suite.badge}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-black/4 p-3 sm:gap-3 sm:p-4">
          {suite.gallery.map((photo, index) => (
            <div key={photo} className="overflow-hidden rounded-[1.4rem] bg-white">
              <img
                src={asset(photo)}
                alt={`${suite.title} dettaglio ${index + 1}`}
                className="h-24 w-full object-cover sm:h-32"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className={[
          "flex flex-col justify-center p-8 sm:p-12 lg:p-16",
          suite.reverse ? "order-2 text-black lg:order-1" : "order-2 text-white",
        ].join(" ")}
      >
        <div className={["text-[10px] font-black uppercase tracking-[0.3em]", suite.reverse ? "text-black/35" : "text-white/35"].join(" ")}>
          {suite.eyebrow}
        </div>
        <div className="mt-6 inline-flex rounded-2xl bg-white/10 p-3 backdrop-blur-xl">
          <Icon className={["h-7 w-7", suite.accent].join(" ")} />
        </div>
        <h3 className={["mt-6 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.05em] sm:text-6xl", suite.reverse ? "text-black" : "text-white"].join(" ")}>
          {suite.title}
        </h3>
        <p className={["mt-5 text-lg font-medium leading-8 sm:text-xl", suite.reverse ? "text-black/55" : "text-white/58"].join(" ")}>
          {suite.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {suite.features.map((feature) => (
            <span
              key={feature}
              className={[
                "rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em]",
                suite.reverse ? "border border-black/8 bg-black/4 text-black/38" : "border border-white/10 bg-white/6 text-white/38",
              ].join(" ")}
            >
              {feature}
            </span>
          ))}
        </div>

        <a
          href="#galleria"
          className={["mt-10 inline-flex items-center gap-4 text-lg font-extrabold transition-all hover:gap-6 sm:text-xl", suite.accent].join(" ")}
        >
          Guarda la galleria della camera
          <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </a>
      </div>
    </motion.article>
  );
}

const SuitesSection = () => (
  <section id="camere" className="relative overflow-hidden bg-mareden-green-soft py-24 sm:py-36">
    <div className="absolute inset-0 slat-pattern opacity-[0.03]" />
    <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
      <div className="mb-14 max-w-3xl sm:mb-20">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
          Camere & suite
        </span>
        <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-black sm:text-7xl md:text-8xl">
          Tre modi diversi di vivere MarEden
        </h2>
        <p className="mt-5 text-lg font-medium leading-8 text-black/52 sm:text-xl">
          Ogni camera ha un&apos;identita precisa, ma tutte condividono la stessa promessa: bellezza, calma e
          una sensazione di rifugio autentico.
        </p>
      </div>

      <div className="space-y-12 sm:space-y-16">
        {suites.map((suite) => (
          <SuiteShowcase key={suite.title} suite={suite} />
        ))}
      </div>
    </div>
  </section>
);

function RoomChooserSection() {
  const [activeSuite, setActiveSuite] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);

  const suite = suites[activeSuite];
  const allPhotos = [suite.image, ...suite.gallery];
  const currentPhoto = allPhotos[activePhoto] ?? allPhotos[0];

  const selectSuite = (index: number) => {
    setActiveSuite(index);
    setActivePhoto(0);
  };

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
            Galleria camere
          </span>
          <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-black sm:text-7xl md:text-8xl">
            Scegli la camera con piu chiarezza
          </h2>
          <p className="mt-5 text-lg font-medium leading-8 text-black/52 sm:text-xl">
            Qui puoi confrontare le camere in modo semplice: atmosfera, punti forti e una selezione fotografica
            dedicata per capire subito quale fa piu per te.
          </p>
        </div>

        <div className="mb-8 grid gap-3 sm:mb-10 sm:grid-cols-3">
          {suites.map((item, index) => {
            const isActive = index === activeSuite;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => selectSuite(index)}
                className={[
                  "cursor-pointer rounded-[2rem] border px-5 py-5 text-left transition-all duration-300",
                  isActive
                    ? "border-black/12 bg-black text-white shadow-[0_18px_45px_rgba(0,0,0,0.1)]"
                    : "border-black/6 bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.04)] hover:border-black/12 hover:bg-black/[0.02]",
                ].join(" ")}
              >
                <div className={["text-[10px] font-black uppercase tracking-[0.26em]", isActive ? "text-white/45" : "text-black/35"].join(" ")}>
                  {item.eyebrow}
                </div>
                <div className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">{item.title}</div>
                <div className={["mt-2 text-sm leading-6", isActive ? "text-white/65" : "text-black/50"].join(" ")}>
                  {item.atmosphere}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="overflow-hidden rounded-[3rem] bg-white shadow-[0_35px_90px_rgba(0,0,0,0.12)]">
              <img
                src={asset(currentPhoto)}
                alt={suite.title}
                className="h-[24rem] w-full object-cover sm:h-[34rem] lg:h-[42rem]"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {allPhotos.map((photo, index) => (
                <button
                  key={`${suite.title}-${photo}`}
                  type="button"
                  onClick={() => setActivePhoto(index)}
                  className={[
                    "cursor-pointer overflow-hidden rounded-[1.4rem] border bg-white transition-all",
                    activePhoto === index
                      ? "border-black/18 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                      : "border-black/6 hover:border-black/12",
                  ].join(" ")}
                >
                  <img
                    src={asset(photo)}
                    alt={`${suite.title} anteprima ${index + 1}`}
                    className="h-24 w-full object-cover sm:h-28"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[3rem] border border-black/6 bg-mareden-green-soft/55 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.06)] sm:p-10">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-black/35">{suite.eyebrow}</div>
              <h3 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.05em] text-black sm:text-5xl">
                {suite.title}
              </h3>
              <p className="mt-5 text-lg font-medium leading-8 text-black/55">{suite.description}</p>

              <div className="mt-8 rounded-[2rem] bg-white p-5 shadow-[0_14px_38px_rgba(0,0,0,0.05)]">
                <div className="text-[10px] font-black uppercase tracking-[0.26em] text-black/35">
                  Ideale per
                </div>
                <div className="mt-3 text-base leading-7 text-black/65">{suite.idealFor}</div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {suite.quickFacts.map((fact) => (
                  <div
                    key={fact}
                    className="rounded-[1.6rem] border border-black/6 bg-white/85 p-4 text-sm font-bold leading-6 text-black/65"
                  >
                    {fact}
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <div className="text-[10px] font-black uppercase tracking-[0.26em] text-black/35">
                  Percezione della camera
                </div>
                <div className="mt-3 text-base leading-7 text-black/65">{suite.atmosphere}</div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#galleria"
                className="inline-flex w-full items-center justify-center rounded-full bg-black px-5 py-4 text-center text-[10px] font-black uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02] sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.24em]"
              >
                Continua con la galleria
              </a>
              <a
                href="#top"
                className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white px-5 py-4 text-center text-[10px] font-black uppercase tracking-[0.14em] text-black/60 transition-colors hover:text-black sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.24em]"
              >
                Torna alla panoramica
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoRail({
  title,
  eyebrow,
  photos,
}: {
  title: string;
  eyebrow: string;
  photos: string[];
}) {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto mb-8 max-w-7xl px-6 sm:mb-10 sm:px-8">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
          {eyebrow}
        </span>
        <h3 className="mt-3 text-4xl font-extrabold uppercase tracking-[-0.05em] text-black sm:text-5xl">
          {title}
        </h3>
      </div>

      <div className="no-scrollbar flex gap-5 overflow-x-auto px-6 pb-2 sm:px-8">
        {photos.map((photo, index) => (
          <motion.div
            key={photo}
            whileHover={{ y: -6 }}
            className="h-[23rem] w-[18rem] flex-none overflow-hidden rounded-[2.4rem] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:h-[28rem] sm:w-[22rem]"
          >
            <img src={asset(photo)} alt={`${title} ${index + 1}`} className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const GallerySection = () => (
  <section id="galleria" className="bg-white">
    <div className="mx-auto max-w-7xl px-6 pt-24 sm:px-8 sm:pt-32">
      <div className="max-w-3xl">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
          Galleria reale
        </span>
        <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-black sm:text-7xl md:text-8xl">
          La home adesso nasce dalle foto vere
        </h2>
        <p className="mt-5 text-lg font-medium leading-8 text-black/52 sm:text-xl">
          Esterni, spazi comuni, camere e dettagli: tutto il racconto visivo e costruito sui materiali reali
          della struttura, senza stock e senza forzature.
        </p>
      </div>
    </div>

    <PhotoRail
      eyebrow="Struttura & spazi comuni"
      title="Ingresso, facciata e atmosfera quotidiana"
      photos={commonGallery}
    />
    <PhotoRail
      eyebrow="Scatti verticali"
      title="Proporzioni, luce e identita visiva"
      photos={verticalGallery}
    />
    <PhotoRail
      eyebrow="Dettagli"
      title="Texture, luce, neon e piccole scene"
      photos={detailGallery}
    />
  </section>
);

const ClosingSection = () => (
  <section id="experience" className="section-container relative overflow-hidden">
    <div className="absolute right-0 top-0 -z-10 opacity-5">
      <TreePine className="h-[420px] w-[420px] text-primary sm:h-[760px] sm:w-[760px]" />
    </div>

    <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative">
        <div className="overflow-hidden rounded-[3rem] shadow-[0_36px_90px_rgba(0,0,0,0.12)]">
          <img
            src={asset("/beb/Foto B&B/20260517_182056.jpg")}
            alt="Ingresso e spazi esterni di MarEden"
            className="h-[32rem] w-full object-cover sm:h-[40rem]"
          />
        </div>
        <div className="glass-panel absolute -bottom-8 left-4 right-4 p-6 sm:-bottom-10 sm:left-auto sm:right-8 sm:w-[19rem] sm:p-7">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-primary/12 p-3">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.28em] text-black/45">
              Lusso silenzioso
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-black/55 sm:text-base">
            Un soggiorno pensato per chi vuole dormire bene, rallentare e vivere Porto Empedocle con un
            altro ritmo.
          </p>
        </div>
      </div>

      <div className="max-w-2xl">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary sm:text-[11px]">
          Il valore di MarEden
        </span>
        <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-black sm:text-7xl md:text-8xl">
          Silenzio, camere curate e una posizione perfetta per staccare
        </h2>
        <p className="mt-5 text-lg font-medium leading-8 text-black/52 sm:text-xl">
          Qui il verde accompagna, il design accoglie e la struttura resta il vero centro dell&apos;esperienza.
          MarEden e il posto giusto per chi desidera una camera bella da vivere, non soltanto da fotografare.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Vicino al mare", "Scala dei Turchi e costa a pochi minuti"],
            ["Camere di carattere", "Ogni ambiente ha una personalita distinta"],
            ["Atmosfera calma", "Spazi, luce e dettagli che fanno respirare"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[2rem] border border-black/6 bg-white/78 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.05)]">
              <div className="text-sm font-extrabold uppercase tracking-[0.18em] text-black">{title}</div>
              <div className="mt-2 text-sm leading-6 text-black/50">{text}</div>
            </div>
          ))}
        </div>

        <a
          href="#camere"
          className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-black px-8 py-4 text-[11px] font-black uppercase tracking-[0.24em] text-white transition-transform hover:scale-[1.02] sm:w-auto"
        >
          Scegli la tua camera
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black py-20 text-white sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:grid-cols-3 sm:px-10">
      <div className="sm:col-span-2">
        <div className="text-4xl font-extrabold uppercase tracking-tighter sm:text-5xl">
          MarEden<span className="text-primary">.</span>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/48 sm:text-lg">
          B&amp;B di charme a Porto Empedocle, tra quiete, camere curate e un&apos;atmosfera che mescola design,
          natura e luce mediterranea.
        </p>
      </div>
      <div className="grid gap-6 text-sm text-white/45">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.32em] text-white/20">Posizione</div>
          <div className="mt-2 leading-7">Porto Empedocle, Sicilia</div>
        </div>
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.32em] text-white/20">Focus</div>
          <div className="mt-2 leading-7">Camere, suite, silenzio, natura, mare</div>
        </div>
      </div>
    </div>
    <div className="mx-auto mt-14 max-w-7xl px-6 text-xs text-white/30 sm:px-10">
      Sito realizzato da{" "}
      <a
        href="https://davidemarchica.it/servizi/siti-web-agrigento/"
        target="_blank"
        rel="noopener"
        className="text-white/50 underline-offset-4 transition hover:text-white hover:underline"
      >
        Davide Marchica
      </a>
    </div>
  </footer>
);

export function MaredenExperience() {
  return (
    <main className="overflow-x-clip bg-white">
      <Navbar />
      <Hero />
      <StructureSection />
      <SuitesSection />
      <RoomChooserSection />
      <GallerySection />
      <ClosingSection />
      <Footer />
    </main>
  );
}
