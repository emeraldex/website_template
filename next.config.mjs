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
  async redirects() {
    // Corner House used to be served at the site root. Its pages now live under
    // /corner-house, so old links and bookmarks still land on the right page.
    const cornerHousePages = ['about', 'cafes', 'contact', 'events', 'loyalty', 'menu', 'reservations'];
    return [
      ...cornerHousePages.flatMap((page) => [
        { source: `/${page}`, destination: `/corner-house/${page}`, permanent: true },
        { source: `/${page}/:path*`, destination: `/corner-house/${page}/:path*`, permanent: true },
      ]),
      // Online ordering was retired; send old links and bookmarks to the menu.
      { source: '/order', destination: '/corner-house/menu', permanent: true },
      { source: '/order/:path*', destination: '/corner-house/menu', permanent: true },
      { source: '/corner-house/order', destination: '/corner-house/menu', permanent: true },
    ];
  },
};

export default nextConfig;
