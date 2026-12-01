import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // O next/image converte as fotos de public/img para AVIF e WebP,
    // com o JPG original como alternativa.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
