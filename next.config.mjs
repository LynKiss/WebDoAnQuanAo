/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  },
  async redirects() {
    return [
      {
        source: "/sign-in",
        destination: "/login",
        permanent: false
      },
      {
        source: "/sign-up",
        destination: "/register",
        permanent: false
      },
      {
        source: "/forgot",
        destination: "/forgot-password",
        permanent: false
      },
      {
        source: "/men",
        destination: "/products?category=nam",
        permanent: false
      },
      {
        source: "/women",
        destination: "/products?category=nu",
        permanent: false
      },
      {
        source: "/sports",
        destination: "/products?category=the-thao",
        permanent: false
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: "/collections/:slug",
        destination: "/products?collection=:slug"
      },
      {
        source: "/catalog/:category",
        destination: "/products?category=:category"
      }
    ];
  }
};

export default nextConfig;
