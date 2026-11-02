"use client";
import { ArrowIcon } from "@/components/ui/arrow-icon";

import { useEffect, useMemo, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapListing } from "@/data/map-listings";
import { hasValidCoordinates } from "@/data/map-types";
import styles from "./property-explorer.module.css";

type Props = {
  listings: MapListing[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export default function PropertyMap({
  listings: allListings,
  selectedId,
  hoveredId,
  onSelect,
  onClose,
}: Props) {
  const listings = useMemo(
    () => allListings.filter(hasValidCoordinates),
    [allListings],
  );
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.Marker>());
  const selectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const [tileError, setTileError] = useState(false);
  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    if (!container.current) return;
    const map = L.map(container.current, {
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: true,
    }).setView([29.82, -95.55], 9);
    mapRef.current = map;
    L.control.zoom({ position: "topright" }).addTo(map);
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      },
    ).addTo(map);
    tiles.on("tileerror", () => setTileError(true));
    tiles.on("tileload", () => setTileError(false));
    const observer = new ResizeObserver(() =>
      map.invalidateSize({ pan: false }),
    );
    observer.observe(container.current);
    setReady(true);
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markers.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    markers.current.forEach((marker) => marker.remove());
    markers.current.clear();
    listings.forEach((listing) => {
      if (!hasValidCoordinates(listing)) return;
      const photoPin = document.createElement("span");
      photoPin.className = styles.pin;
      const photo = document.createElement("img");
      const { props } = getImageProps({
        src: listing.image,
        alt: "",
        width: 96,
        height: 96,
        sizes: "52px",
      });
      photo.src = props.src;
      if (props.srcSet) photo.srcset = props.srcSet;
      photo.sizes = "52px";
      photo.alt = "";
      photo.width = 52;
      photo.height = 52;
      photo.decoding = "async";
      photoPin.append(photo);
      const icon = L.divIcon({
        className: styles.marker,
        html: photoPin,
        iconSize: [58, 58],
        iconAnchor: [29, 29],
      });
      const marker = L.marker(listing.coordinates, {
        icon,
        title: `Show ${listing.title}`,
        alt: listing.title,
        keyboard: true,
      }).addTo(map);
      marker.on("click", () => selectRef.current(listing.id));
      markers.current.set(listing.id, marker);
    });
    if (listings.length > 0)
      map.fitBounds(
        L.latLngBounds(listings.map((listing) => listing.coordinates)),
        { padding: [65, 65], maxZoom: 12, animate: false },
      );
  }, [listings, ready]);

  useEffect(() => {
    markers.current.forEach((marker, id) => {
      marker
        .getElement()
        ?.classList.toggle(styles.activeMarker, id === selectedId);
      marker
        .getElement()
        ?.classList.toggle(styles.hoveredMarker, id === hoveredId);
      marker
        .getElement()
        ?.setAttribute("aria-pressed", String(id === selectedId));
      marker.setZIndexOffset(id === selectedId || id === hoveredId ? 1000 : 0);
    });
  }, [selectedId, hoveredId, listings, ready]);

  useEffect(() => {
    const selected = listings.find((listing) => listing.id === selectedId);
    if (selected && mapRef.current)
      mapRef.current.panTo(selected.coordinates, {
        animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
  }, [selectedId, listings]);

  const selected = listings.find((listing) => listing.id === selectedId);
  function closePreview() {
    onClose();
    if (selectedId)
      markers.current
        .get(selectedId)
        ?.getElement()
        ?.focus({ preventScroll: true });
  }
  function resetView() {
    if (listings.length)
      mapRef.current?.fitBounds(
        L.latLngBounds(listings.map((listing) => listing.coordinates)),
        { padding: [65, 65], maxZoom: 12, animate: false },
      );
  }
  return (
    <div
      className={styles.mapShell}
      onKeyDown={(event) => {
        if (event.key === "Escape" && selected) {
          event.preventDefault();
          closePreview();
        }
      }}
    >
      <div
        ref={container}
        className={styles.mapCanvas}
        role="region"
        aria-label="Interactive map of property locations"
      />
      <div className={styles.mapHeading}>
        <span className={styles.mapIcon} aria-hidden="true">
          <ArrowIcon />
        </span>
        <div>
          <strong>Greater Houston</strong>
          <span>Opportunities on the map</span>
        </div>
      </div>
      <button
        className={styles.resetMap}
        type="button"
        onClick={resetView}
        aria-label="Fit all matching properties on map"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M3 3l5 5m13-5-5 5M3 21l5-5m13 5-5-5" />
        </svg>
        <span>Reset view</span>
      </button>
      {selected ? (
        <div className={styles.mapPreview} aria-live="polite">
          <button
            type="button"
            className={styles.closePreview}
            aria-label="Close property preview"
            onClick={closePreview}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
          <Image
            src={selected.image}
            alt=""
            width={560}
            height={280}
            sizes="280px"
          />
          <div>
            <span>
              {selected.type} · {selected.area}
            </span>
            <strong>{selected.title}</strong>
            <p>
              {selected.address}, {selected.city}
            </p>
            <Link href={`/properties/${selected.id}`}>
              View property{" "}
              <span aria-hidden="true">
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </div>
      ) : (
        <span className={styles.mapHint}>
          <span className={styles.dot} />
          Select a pin to explore
        </span>
      )}
      {tileError && (
        <span className={styles.mapError} role="status">
          Map imagery is unavailable. You can still explore the property pins
          and listings.
        </span>
      )}
    </div>
  );
}
