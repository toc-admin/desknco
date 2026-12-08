import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  async redirects() {
    // Fantomske rute na koje su pokazivali canonicali starog (Vite) weba —
    // Google ih je mogao indeksirati iako nikad nisu postojale kao stranice.
    return [
      { source: "/dnevni-najam", destination: "/dnevni-najam-ureda", permanent: true },
      { source: "/dugorocni-najam", destination: "/dugorocni-najam-ureda", permanent: true },
      { source: "/uredi", destination: "/rezerviraj-ured", permanent: true },
      { source: "/sobe-za-sastanke-rezervacija", destination: "/rezerviraj-sobu-za-sastanke", permanent: true },
    ];
  },
};

export default nextConfig;
