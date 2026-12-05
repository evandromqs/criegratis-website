import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname),

  experimental: {
    agentUpgrade: "security",
  },

  async redirects() {
    return [
      {
        source: "/mais-usadas",
        destination: "/ferramentas",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "criegratis.com.br" }],
        destination: "https://www.criegratis.com.br/:path*",
        permanent: true,
      },
    ];
  },

  // Cabeçalhos de cache otimizados para alto desempenho no PageSpeed Insights
  async headers() {
    return [
      {
        // Assets estáticos (fontes, imagens, favicons, svgs): Cache imutável de 1 ano
        source: "/:all*(svg|jpg|jpeg|png|webp|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Service Worker: não cachear para permitir atualizações instantâneas do PWA
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        // Manifest PWA
        source: "/manifest.webmanifest",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
