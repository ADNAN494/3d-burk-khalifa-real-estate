/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict Mode double-mounts components in dev, which makes React Three Fiber
  // create (and leak) a second WebGL context — exhausting the browser's context
  // limit and causing "Error creating WebGL context". One Canvas, one context.
  reactStrictMode: false,
  transpilePackages: ['three'],
}

export default nextConfig
