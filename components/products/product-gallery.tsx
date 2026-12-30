"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import {
  getProductImageViewLabel,
  type ProductImage,
} from "@/lib/products";

type ProductGalleryProps = {
  images: ProductImage[];
  productName: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const galleryId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeImage = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  const selectImage = useCallback((index: number) => {
    setActiveIndex(index);
    setZoom(MIN_ZOOM);
    setOffset({ x: 0, y: 0 });
  }, []);

  const openZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
    setOffset({ x: 0, y: 0 });
    setZoomOpen(true);
  }, []);

  const closeZoom = useCallback(() => {
    setZoomOpen(false);
    setZoom(MIN_ZOOM);
    setOffset({ x: 0, y: 0 });
    dragRef.current = null;
  }, []);

  const changeZoom = useCallback((next: number) => {
    const clamped = clamp(next, MIN_ZOOM, MAX_ZOOM);
    setZoom(clamped);
    if (clamped === MIN_ZOOM) {
      setOffset({ x: 0, y: 0 });
    }
  }, []);

  useEffect(() => {
    if (!zoomOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeZoom();
      }
      if (event.key === "ArrowRight" && hasMultiple) {
        event.preventDefault();
        selectImage((activeIndex + 1) % images.length);
      }
      if (event.key === "ArrowLeft" && hasMultiple) {
        event.preventDefault();
        selectImage((activeIndex - 1 + images.length) % images.length);
      }
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        changeZoom(zoom + ZOOM_STEP);
      }
      if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        changeZoom(zoom - ZOOM_STEP);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    activeIndex,
    changeZoom,
    closeZoom,
    hasMultiple,
    images.length,
    selectImage,
    zoom,
    zoomOpen,
  ]);

  if (!activeImage) {
    return null;
  }

  const activeLabel = getProductImageViewLabel(activeImage.view);

  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "flex flex-col gap-3",
          hasMultiple && "lg:flex-row-reverse lg:items-start",
        )}
      >
        <div
          id={`${galleryId}-panel`}
          role={hasMultiple ? "tabpanel" : undefined}
          className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_-28px_rgba(23,43,77,0.35)]"
        >
          <div className="relative aspect-square bg-white">
            {images.map((image, index) => {
              const selected = index === activeIndex;
              return (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={selected ? image.alt : ""}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  aria-hidden={!selected}
                  className={cn(
                    "object-contain p-6 transition-opacity duration-300 ease-out motion-reduce:transition-none sm:p-10",
                    selected ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                />
              );
            })}
            <button
              type="button"
              onClick={openZoom}
              className="absolute inset-0 cursor-zoom-in"
              aria-label={`Zoom ${productName}, ${activeLabel}`}
            />
            <button
              type="button"
              onClick={openZoom}
              className="absolute right-3 bottom-3 z-10 inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-white/95 px-3 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-blue hover:text-blue"
            >
              <ZoomIcon />
              Zoom
            </button>
          </div>
          <p className="border-t border-line px-4 py-2.5 text-xs font-semibold tracking-wide text-muted uppercase">
            {activeLabel}
          </p>
        </div>

        {hasMultiple ? (
          <ul
            className="flex gap-2 overflow-x-auto pb-1 lg:w-[5.75rem] lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label={`${productName} views`}
          >
            {images.map((image, index) => {
              const selected = index === activeIndex;
              const label = getProductImageViewLabel(image.view);
              return (
                <li key={image.src} className="shrink-0">
                  <button
                    type="button"
                    role="tab"
                    id={`${galleryId}-tab-${index}`}
                    aria-selected={selected}
                    aria-controls={`${galleryId}-panel`}
                    onClick={() => selectImage(index)}
                    className={cn(
                      "relative block h-[4.5rem] w-[4.5rem] overflow-hidden rounded-xl border bg-white transition-colors sm:h-20 sm:w-20",
                      selected
                        ? "border-blue ring-2 ring-blue/20"
                        : "border-line hover:border-blue/50",
                    )}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                    <span className="sr-only">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      {zoomOpen ? (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-navy/80 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image zoom`}
        >
          <div className="mb-3 flex items-center justify-between gap-3 text-white">
            <p className="truncate text-sm font-semibold">
              {productName}
              <span className="ml-2 font-medium text-white/70">{activeLabel}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => changeZoom(zoom - ZOOM_STEP)}
                disabled={zoom <= MIN_ZOOM}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg font-semibold text-navy disabled:opacity-40"
                aria-label="Zoom out"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => changeZoom(zoom + ZOOM_STEP)}
                disabled={zoom >= MAX_ZOOM}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg font-semibold text-navy disabled:opacity-40"
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeZoom}
                className="inline-flex h-10 items-center rounded-lg bg-white px-3 text-sm font-semibold text-navy"
              >
                Close
              </button>
            </div>
          </div>

          <div
            className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-white"
            onPointerDown={(event) => {
              if (zoom <= MIN_ZOOM) {
                return;
              }
              event.currentTarget.setPointerCapture(event.pointerId);
              dragRef.current = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                originX: offset.x,
                originY: offset.y,
              };
            }}
            onPointerMove={(event) => {
              const drag = dragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) {
                return;
              }
              setOffset({
                x: drag.originX + (event.clientX - drag.startX),
                y: drag.originY + (event.clientY - drag.startY),
              });
            }}
            onPointerUp={() => {
              dragRef.current = null;
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
            onDoubleClick={() => {
              changeZoom(zoom > MIN_ZOOM ? MIN_ZOOM : 2);
            }}
          >
            <div
              className={cn(
                "absolute inset-0 transition-transform duration-200 ease-out motion-reduce:transition-none",
                zoom > MIN_ZOOM ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in",
              )}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
              }}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                quality={100}
                className="object-contain p-4 sm:p-8"
                draggable={false}
              />
            </div>
          </div>

          {hasMultiple ? (
            <ul className="mt-3 flex justify-center gap-2 overflow-x-auto pb-1">
              {images.map((image, index) => {
                const selected = index === activeIndex;
                const label = getProductImageViewLabel(image.view);
                return (
                  <li key={`zoom-${image.src}`} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => selectImage(index)}
                      className={cn(
                        "relative block h-14 w-14 overflow-hidden rounded-lg border bg-white",
                        selected ? "border-blue ring-2 ring-blue/30" : "border-white/40",
                      )}
                      aria-label={label}
                      aria-pressed={selected}
                    >
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ZoomIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="8.5" cy="8.5" r="5.25" />
      <path d="M12.4 12.4 17 17" strokeLinecap="round" />
      <path d="M8.5 6.2v4.6M6.2 8.5h4.6" strokeLinecap="round" />
    </svg>
  );
}
