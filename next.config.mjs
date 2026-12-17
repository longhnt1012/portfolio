// Xuất bản tĩnh (thư mục "out"). Khi đăng lên GitHub Pages theo dạng
// https://<tai-khoan>.github.io/<ten-kho>/ , build với BASE_PATH=/<ten-kho>
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
