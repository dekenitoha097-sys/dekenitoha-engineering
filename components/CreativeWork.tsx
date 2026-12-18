"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cuboid, Instagram, PenTool, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import "./CreativeWork.css";

type Artwork = { src: string; alt: string };

const drawings: Artwork[] = Array.from({ length: 17 }, (_, index) => {
  const number = index + 1;
  return {
    src: `/dessin_3d/dessin${number}.png`,
    alt: `Dessin de Toha ${number}`,
  };
});

const blenderWorks: Artwork[] = Array.from({ length: 6 }, (_, index) => {
  const number = index + 1;
  return {
    src: `/dessin_3d/3d${number}.png`,
    alt: `Création 3D Blender de Toha ${number}`,
  };
});
const INSTAGRAM_URL = "https://www.instagram.com/tohaarts_/";
type GalleryKey = "drawings" | "blender";
type ActiveArtwork = { gallery: GalleryKey; index: number };

function InfiniteArtworkRow({
  title,
  artworks,
  direction,
  emptyLabel,
}: {
  title: string;
  artworks: Artwork[];
  direction: "left" | "right";
  emptyLabel: string;
}) {
  const isEmpty = artworks.length === 0;
  const items = isEmpty ? Array.from({ length: 7 }, (_, index) => index) : artworks;

  return (
    <section className={`creative-marquee-row marquee-${direction}`} aria-label={title}>
      <h3 className="creative-row-title">
        {direction === "left" ? <PenTool size={17} aria-hidden="true" /> : <Cuboid size={17} aria-hidden="true" />}
        {title}
      </h3>
      <div className="creative-marquee-window">
        <div className="creative-marquee-track">
          {[0, 1].map((copy) => (
            <div className="creative-marquee-group" key={copy} aria-hidden={copy === 1}>
              {items.map((item) => {
                if (isEmpty) {
                  return (
                    <div className="creative-marquee-placeholder" key={`${copy}-${item}`}>
                      <Cuboid size={27} strokeWidth={1.35} aria-hidden="true" />
                      <span>{emptyLabel}</span>
                    </div>
                  );
                }

                const artwork = item as Artwork;
                return (
                  <figure
                    className={`creative-marquee-artwork ${direction === "right" ? "creative-3d-marquee-artwork" : ""}`}
                    key={`${copy}-${artwork.src}`}
                  >
                    <Image src={artwork.src} alt={copy === 0 ? artwork.alt : ""} width={420} height={560} />
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type CreativeWorkProps = { mode?: "home" | "page" };

export default function CreativeWork({ mode = "home" }: CreativeWorkProps) {
  const { t, locale } = useTranslation();
  const isPage = mode === "page";
  const Heading = isPage ? "h1" : "h2";
  const [activeArtwork, setActiveArtwork] = useState<ActiveArtwork | null>(null);
  const activeGallery = activeArtwork?.gallery === "drawings" ? drawings : blenderWorks;
  const selectedArtwork = activeArtwork ? activeGallery[activeArtwork.index] : null;

  const getAlt = (artwork: Artwork, index: number, gallery: GalleryKey) => {
    if (locale !== "en") return artwork.alt;
    const kind = gallery === "drawings" ? "Drawing" : "Blender 3D artwork";
    return `${kind} ${index + 1} by Toha`;
  };

  useEffect(() => {
    if (!activeArtwork) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveArtwork(null);
      if (event.key === "ArrowRight") {
        setActiveArtwork((current) => {
          if (!current) return current;
          const gallery = current.gallery === "drawings" ? drawings : blenderWorks;
          return { ...current, index: (current.index + 1) % gallery.length };
        });
      }
      if (event.key === "ArrowLeft") {
        setActiveArtwork((current) => {
          if (!current) return current;
          const gallery = current.gallery === "drawings" ? drawings : blenderWorks;
          return { ...current, index: (current.index - 1 + gallery.length) % gallery.length };
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeArtwork]);

  return (
    <section
      id={isPage ? "creative-page" : "creations"}
      className={`creative-section ${isPage ? "creative-page-section" : "creative-home-section"}`}
      aria-labelledby={isPage ? "creative-page-title" : "creative-home-title"}
    >
      <div className="creative-container">
        <header className="creative-header">
          <span className="creative-eyebrow">{t("creative.eyebrow" as TranslationKey)}</span>
          <Heading id={isPage ? "creative-page-title" : "creative-home-title"} className="creative-title">
            {isPage ? t("creative.page.title" as TranslationKey) : t("creative.title" as TranslationKey)}
            {!isPage && <> <span>{t("creative.titleHighlight" as TranslationKey)}</span></>}
          </Heading>
          <p className="creative-description">
            {isPage ? t("creative.page.description" as TranslationKey) : t("creative.description" as TranslationKey)}
          </p>
        </header>

        {isPage ? (
          <div className="creative-static-galleries">
            <section className="creative-static-section" aria-labelledby="drawings-gallery-title">
              <div className="creative-static-heading">
                <h2 id="drawings-gallery-title" className="creative-row-title">
                  <PenTool size={18} aria-hidden="true" /> {t("creative.drawings.title" as TranslationKey)}
                </h2>
                <a className="creative-row-instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Instagram size={15} aria-hidden="true" /> {t("creative.instagram" as TranslationKey)}
                </a>
              </div>
              <div className="creative-static-art-grid">
                {drawings.map((artwork, index) => (
                  <button
                    type="button"
                    className="creative-static-artwork"
                    key={artwork.src}
                    onClick={() => setActiveArtwork({ gallery: "drawings", index })}
                    aria-label={`${t("creative.openArtwork" as TranslationKey)} ${index + 1}`}
                  >
                    <Image src={artwork.src} alt={getAlt(artwork, index, "drawings")} width={420} height={560} />
                  </button>
                ))}
              </div>
            </section>

            <section className="creative-static-section" aria-labelledby="blender-gallery-title">
              <div className="creative-static-heading">
                <h2 id="blender-gallery-title" className="creative-row-title">
                  <Cuboid size={18} aria-hidden="true" /> {t("creative.blender.title" as TranslationKey)}
                </h2>
              </div>
              {blenderWorks.length > 0 ? (
                <div className="creative-static-art-grid creative-3d-art-grid">
                  {blenderWorks.map((artwork, index) => (
                    <button
                      type="button"
                      className="creative-static-artwork creative-3d-artwork"
                      key={artwork.src}
                      onClick={() => setActiveArtwork({ gallery: "blender", index })}
                      aria-label={`${t("creative.openArtwork" as TranslationKey)} ${index + 1}`}
                    >
                      <Image src={artwork.src} alt={getAlt(artwork, index, "blender")} width={420} height={560} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="creative-static-empty">
                  <Cuboid size={32} strokeWidth={1.35} aria-hidden="true" />
                  <span>{t("creative.blender.pending" as TranslationKey)}</span>
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="creative-marquees">
            <InfiniteArtworkRow
              title={t("creative.drawings.title" as TranslationKey)}
              artworks={drawings}
              direction="left"
              emptyLabel={t("creative.gallery.pending" as TranslationKey)}
            />
            <InfiniteArtworkRow
              title={t("creative.blender.title" as TranslationKey)}
              artworks={blenderWorks}
              direction="right"
              emptyLabel={t("creative.blender.pending" as TranslationKey)}
            />
          </div>
        )}

        {!isPage && (
          <div className="creative-actions">
            <Link href="/creations" className="creative-cta">
              {t("creative.home.cta" as TranslationKey)} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {selectedArtwork && activeArtwork && (
        <div
          className="creative-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={getAlt(selectedArtwork, activeArtwork.index, activeArtwork.gallery)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveArtwork(null);
          }}
        >
          <button
            type="button"
            className="creative-lightbox-close"
            onClick={() => setActiveArtwork(null)}
            aria-label={t("creative.closeArtwork" as TranslationKey)}
          >
            <X size={22} />
          </button>
          <button
            type="button"
            className="creative-lightbox-prev"
            onClick={() => setActiveArtwork((current) => {
              if (!current) return current;
              const gallery = current.gallery === "drawings" ? drawings : blenderWorks;
              return { ...current, index: (current.index - 1 + gallery.length) % gallery.length };
            })}
            aria-label={t("creative.previousArtwork" as TranslationKey)}
          >
            <ChevronLeft size={26} />
          </button>
          <div className="creative-lightbox-stage">
            <Image src={selectedArtwork.src} alt={getAlt(selectedArtwork, activeArtwork.index, activeArtwork.gallery)} fill sizes="(max-width: 700px) 96vw, 88vw" priority />
          </div>
          <button
            type="button"
            className="creative-lightbox-next"
            onClick={() => setActiveArtwork((current) => {
              if (!current) return current;
              const gallery = current.gallery === "drawings" ? drawings : blenderWorks;
              return { ...current, index: (current.index + 1) % gallery.length };
            })}
            aria-label={t("creative.nextArtwork" as TranslationKey)}
          >
            <ChevronRight size={26} />
          </button>
          <p className="creative-lightbox-caption">
            {getAlt(selectedArtwork, activeArtwork.index, activeArtwork.gallery)} <span>{activeArtwork.index + 1} / {activeGallery.length}</span>
          </p>
        </div>
      )}
    </section>
  );
}
