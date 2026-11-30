"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import "./gallery.css";

type Slide = {
  title: string;
  description: string;
  small: string;
  large: string;
};

type GalleryProps = {
  eyebrow: string;
  title: string;
  slides: Slide[];
  reverse?: boolean;
  lang: "vi" | "en";
};

const viewportStep = 0.6;

export function Gallery({ eyebrow, title, slides, reverse = false, lang }: GalleryProps) {
  const headingId = useId();
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const geometry = useRef({ top: 0, padding: 0, step: 1 });
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: 0 });

  useEffect(() => {
    const view = section.current;
    const pin = panel.current;
    if (!view || !pin || slides.length < 2) return;

    let frame = 0;

    function update() {
      if (!view) return;

      const { top, padding, step } = geometry.current;
      const distance = top - view.getBoundingClientRect().top - padding;
      const index = Math.max(0, Math.min(slides.length - 1, Math.floor(distance / step)));
      setSlide((state) =>
        index === state.current ? state : { current: index, previous: state.current },
      );
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    function measure() {
      if (!view || !pin) return;

      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const top = (window.innerHeight - pin.offsetHeight) / 2 + (mobile ? -20 : 100);
      const padding = parseFloat(getComputedStyle(view).paddingTop);
      const step = window.innerHeight * viewportStep;

      geometry.current = { top, padding, step };
      view.style.setProperty("--gallery-top", `${top}px`);
      view.style.setProperty("--gallery-step", `${step}px`);
      update();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(pin);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [slides.length]);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!section.current || slides.length < 2) return;

    const targets: Record<string, number> = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: slides.length - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;

    event.preventDefault();
    const index = Math.max(0, Math.min(slides.length - 1, target));
    const { top, padding, step } = geometry.current;
    window.scrollTo({
      top: window.scrollY + section.current.getBoundingClientRect().top + padding - top + index * step + 1,
      behavior: "instant",
    });
  }

  if (!slides.length) return null;

  const direction = previous === current ? "none" : previous < current ? "forward" : "back";
  const imageClass = (index: number) =>
    index === current ? "is-current" : index === previous ? "was-current" : "";

  return (
    <section
      ref={section}
      className={`upper-gallery${reverse ? " upper-gallery--reverse" : ""}`}
      aria-labelledby={headingId}
      aria-keyshortcuts="ArrowLeft ArrowRight Home End"
      tabIndex={0}
      data-direction={direction}
      onKeyDown={onKeyDown}
      style={{ "--gallery-slide-count": slides.length } as CSSProperties}
    >
      <div ref={panel} className="upper-gallery__pin">
        <div className="upper-gallery__grid">
          <div className="upper-gallery__intro">
            <p className="upper-gallery__eyebrow">{eyebrow}</p>
            <h2 id={headingId}>{title}</h2>
            <div className="upper-gallery__images upper-gallery__images--small">
              {slides.map((slide, index) => (
                <Image
                  key={slide.small}
                  className={imageClass(index)}
                  src={slide.small}
                  alt=""
                  width={660}
                  height={660}
                  sizes="(max-width: 767px) 100vw, 35vw"
                  unoptimized
                />
              ))}
            </div>
            <span className="upper-gallery__curve upper-gallery__curve--small" aria-hidden="true" />
          </div>
          <div className="upper-gallery__detail">
            <div className="upper-gallery__images upper-gallery__images--large">
              {slides.map((slide, index) => (
                <Image
                  key={slide.large}
                  className={imageClass(index)}
                  src={slide.large}
                  alt=""
                  width={1020}
                  height={561}
                  sizes="(max-width: 767px) 100vw, 57vw"
                  unoptimized
                />
              ))}
            </div>
            <span className="upper-gallery__curve upper-gallery__curve--large" aria-hidden="true" />
            <div
              className="upper-gallery__captions"
              role="group"
              aria-label={lang === "vi" ? "Nội dung đang hiển thị" : "Current slide"}
            >
              {slides.map((slide, index) => (
                <div key={slide.title} className={imageClass(index)} aria-hidden={index !== current}>
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {slides.length > 1 && <div className="upper-gallery__spacer" aria-hidden="true" />}
    </section>
  );
}
