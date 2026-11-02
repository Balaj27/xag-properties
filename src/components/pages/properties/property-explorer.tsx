"use client";
import { ArrowIcon } from "@/components/ui/arrow-icon";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  listingTypes,
  hasValidCoordinates,
  type ListingType,
  type MapListing,
} from "@/data/map-types";
import styles from "./property-explorer.module.css";

const PropertyMap = dynamic(() => import("./property-map"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading}>Loading property map…</div>,
});

export function PropertyExplorer({
  initialListings,
}: {
  initialListings: MapListing[];
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ListingType | "All">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listings = useMemo(() => {
    const search = query.trim().toLowerCase();
    return initialListings.filter(
      (listing) =>
        (type === "All" || listing.type === type) &&
        `${listing.title} ${listing.address} ${listing.city} ${listing.type}`
          .toLowerCase()
          .includes(search),
    );
  }, [query, type, initialListings]);
  const activeId = listings.some((listing) => listing.id === selectedId)
    ? selectedId
    : null;
  const pinnedListings = useMemo(
    () => listings.filter(hasValidCoordinates),
    [listings],
  );

  function selectFromMap(id: string) {
    setSelectedId(id);
    const list = listRef.current;
    const card = list?.querySelector<HTMLElement>(`[data-listing-id="${id}"]`);
    if (list && card && window.matchMedia("(min-width: 1024px)").matches) {
      list.scrollTo({
        top: card.offsetTop - list.offsetTop - 12,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }
  function clearFilters() {
    setQuery("");
    setType("All");
    setSelectedId(null);
  }

  return (
    <section className={styles.explorer} aria-label="Explore property listings">
      <div className="xag-section-inner">
        <div className={styles.toolbar}>
          <label className={styles.search}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <span className={styles.srOnly}>
              Search properties by name, address or city
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a location or property…"
              type="search"
            />
          </label>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter by property type"
          >
            {(
              [
                "All",
                ...listingTypes.filter((item) =>
                  initialListings.some((listing) => listing.type === item),
                ),
              ] as const
            ).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={type === item}
                onClick={() => setType(item)}
              >
                {item === "All" ? "All properties" : item}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.workspace}>
          <div className={styles.mapPanel}>
            <PropertyMap
              listings={pinnedListings}
              selectedId={activeId}
              hoveredId={hoveredId}
              onSelect={selectFromMap}
              onClose={() => setSelectedId(null)}
            />
          </div>
          <div className={styles.resultsPanel}>
            <div className={styles.resultsHeader}>
              <div>
                <span className={styles.eyebrow}>
                  Find your next opportunity
                </span>
                <h2>
                  Explore the collection
                  <span className={styles.count}>{listings.length}</span>
                </h2>
              </div>
              <span
                className={styles.liveCount}
                role="status"
                aria-live="polite"
              >
                {listings.length}{" "}
                {listings.length === 1 ? "property" : "properties"}
              </span>
            </div>
            <div ref={listRef} className={styles.list}>
              {listings.map((listing) => (
                <Link
                  className={`${styles.card} ${activeId === listing.id ? styles.selected : ""}`}
                  key={listing.id}
                  href={`/properties/${listing.id}`}
                  aria-label={`View ${listing.title}`}
                  data-listing-id={listing.id}
                  onMouseEnter={() => setHoveredId(listing.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(listing.id)}
                  onBlur={() => setHoveredId(null)}
                >
                  <div className={styles.cardSelect}>
                    <div className={styles.cardImage}>
                      <Image
                        src={listing.image}
                        alt={listing.title}
                        width={480}
                        height={480}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 240px"
                      />
                      <span>{listing.availability}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <span className={styles.type}>{listing.type}</span>
                      <h3>{listing.title}</h3>
                      <p>
                        {listing.address}
                        <br />
                        {listing.city}
                      </p>
                      <dl>
                        <div>
                          <dt>Area</dt>
                          <dd>{listing.area}</dd>
                        </div>
                        <div>
                          <dt>Type</dt>
                          <dd>{listing.type}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <span className={styles.enquire} aria-hidden="true">
                    View property{" "}
                    <span aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </span>
                </Link>
              ))}
              {listings.length === 0 && (
                <div className={styles.empty}>
                  <h3>No properties found</h3>
                  <p>Try another location or property type.</p>
                  <button type="button" onClick={clearFilters}>
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className={styles.bottomNote}>
          <span>
            <span className={styles.dot} />
            Houston &amp; Southeast Texas
          </span>
          <p>See the possibilities. Find your place.</p>
        </div>
      </div>
    </section>
  );
}
