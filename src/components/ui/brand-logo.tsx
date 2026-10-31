import Image from "next/image";
import { brand } from "@/lib/brand";

export function BrandLogo({
  light = false,
  className = "",
  priority = false,
}: {
  light?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={brand.logo}
      width={446}
      height={260}
      alt={brand.name}
      priority={priority}
      sizes="(max-width: 767px) 116px, 160px"
      className={`brand-logo ${light ? "brand-logo--white" : ""} ${className}`}
    />
  );
}
