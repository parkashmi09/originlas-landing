import Image from "@/components/Img";
import type { StaticImageData } from "next/image";
import ggr from "@assets/icons/oryva-why-ggr-v1.webp";
import rtp from "@assets/icons/oryva-why-rtp-v1.webp";
import api from "@assets/icons/oryva-why-api-v1.webp";
import fair from "@assets/icons/oryva-why-fair-v1.webp";
import brand from "@assets/icons/oryva-why-brand-v1.webp";
import mobile from "@assets/icons/oryva-why-mobile-v1.webp";
import { cn } from "@/lib/utils";

// The six Gemini 3D icons (owner: modern 3D elements); their black backdrop is blended away with screen.
const ICON: Record<string, StaticImageData> = { ggr, rtp, api, fair, brand, mobile };

export function Icon3D({ k, className }: { k: string; className?: string }) {
  return <Image src={ICON[k]} alt="" sizes="160px" className={cn("object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,#000_70%,transparent)]", className)} />;
}
