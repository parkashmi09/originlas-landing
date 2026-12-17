"use client";
// next/image with the phone/desktop quality loader (src/lib/image-loader.ts) passed per image.
// Not set as images.loader="custom" in next.config: in production that turns the /_next/image
// optimizer off (it 404s every picture), and this loader still points at it.
import NextImage, { type ImageProps } from "next/image";
import loader from "@/lib/image-loader";

export default function Img(props: ImageProps) {
  return <NextImage loader={loader} {...props} />;
}
