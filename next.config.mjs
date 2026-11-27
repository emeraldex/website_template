/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Placeholder art ships as our own hand-written SVGs in /public/images.
    // Swap these for real photography (jpg/webp/avif) and this flag can go.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ['image/avif', 'image/webp'],
  },
  // Online ordering was retired; send old links and bookmarks to the menu.
  async redirects() {
    return [
      { source: '/order', destination: '/menu', permanent: true },
      { source: '/order/:path*', destination: '/menu', permanent: true },
    ];
  },
};

export default nextConfig;
