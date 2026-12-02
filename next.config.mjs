// GitHub Pages serves a project site from /<repo-name>, so the deploy workflow
// sets PAGES_BASE_PATH. Locally it is unset and the site runs at the root.
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static HTML/CSS/JS in ./out, no server needed
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
