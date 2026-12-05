/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Permalink bài viết đổi từ /bai/ sang /bai-viet/ (2026-12-05).
      // Redirect vĩnh viễn (308) để link cũ đã chia sẻ vẫn tới đúng bài.
      {
        source: "/bai/:slug",
        destination: "/bai-viet/:slug",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/admin", destination: "/admin/index.html" },
      { source: "/admin/", destination: "/admin/index.html" },
    ];
  },
};

export default nextConfig;
