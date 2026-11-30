"use client";

import Image from "next/image";
import { useId, useState } from "react";
import "./location.css";

type LocationProps = {
  title: string;
  description: string;
  map: string;
  mapLogo: string;
  mapLines?: string;
  sidebar: string;
  groups: {
    title: string;
    items: { id: string; label: string; x: number; y: number }[];
  }[];
  lang: "vi" | "en";
};

export function Location({ title, description, map, mapLogo, mapLines, sidebar, groups, lang }: LocationProps) {
  const sectionId = useId();
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [activePin, setActivePin] = useState<string | null>(null);

  function toggleGroup(index: number) {
    setOpenGroup(openGroup === index ? null : index);
    setActivePin(null);
  }

  return (
    <section className="upper-location" aria-labelledby={sectionId} id="location">
      <div className="upper-location-intro mx-auto text-center">
        <h2 id={sectionId}>{title}</h2>
        <p className="mx-auto">{description}</p>
      </div>
      <div className="upper-location-board">
        <div className="upper-location-sidebar relative">
          <Image src={sidebar} fill unoptimized sizes="(max-width: 767px) 100vw, 24vw" alt="" className="object-cover" />
          <div className="upper-location-groups relative">
            {groups.map((group, index) => {
              const listId = `${sectionId}-group-${index}`;
              return (
                <div key={group.title} className="upper-location-group">
                  <button
                    type="button"
                    className="upper-location-category flex w-full items-center justify-between text-left"
                    aria-expanded={openGroup === index}
                    aria-controls={listId}
                    onClick={() => toggleGroup(index)}
                  >
                    {group.title}
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
                      <path d="m4.5 9 7.5 7.5L19.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <ul id={listId} hidden={openGroup !== index} className="upper-location-list">
                    {group.items.map(({ id, label }) => (
                      <li key={id}>
                        <button
                          type="button"
                          className="upper-location-place flex w-full text-left"
                          aria-pressed={activePin === id}
                          onClick={() => setActivePin(id)}
                          onFocus={() => setActivePin(id)}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setActivePin(id);
                          }}
                        >
                          <span>{id}</span>
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        <div
          className="upper-location-map relative"
          role="group"
          aria-label={lang === "vi" ? "Bản đồ tiện ích xung quanh" : "Map of nearby destinations"}
        >
          {mapLines && <Image src={mapLines} fill unoptimized sizes="80vw" alt="" className="upper-location-map-lines" />}
          <Image src={map} fill unoptimized sizes="(max-width: 767px) 100vw, 80vw" alt="" className="upper-location-map-image" />
          <div className="upper-location-map-logo" aria-hidden="true">
            <Image src={mapLogo} width={133} height={67} unoptimized alt="" />
          </div>
          {groups.flatMap((group, index) => group.items.map(({ id, label, x, y }) => (
            <button
              key={id}
              type="button"
              className="upper-location-pin"
              style={{ left: `${x}%`, top: `${y}%` }}
              data-in-group={openGroup === index}
              data-active={activePin === id}
              data-edge={x < 15 ? "left" : undefined}
              aria-label={`${id}. ${label}`}
              aria-pressed={activePin === id}
              onClick={() => {
                setOpenGroup(index);
                setActivePin(id);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setActivePin(null);
              }}
            >
              {id}
              <span aria-hidden="true" className="upper-location-tooltip">{label}</span>
            </button>
          )))}
        </div>
      </div>
    </section>
  );
}
