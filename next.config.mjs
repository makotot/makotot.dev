const isDev = process.argv.indexOf('dev') !== -1;
const isBuild = process.argv.indexOf('build') !== -1;
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = '1';
  const { build } = await import('velite');
  await build({ watch: isDev, clean: !isDev });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  typedRoutes: true,
  // next/image is not used, so keep sharp (about 19MB per function) out of the
  // deployed functions. Remove this when adopting next/image optimization.
  outputFileTracingExcludes: {
    '/**': ['**/node_modules/**/@img/**', '**/node_modules/**/sharp/**'],
  },
  experimental: {
    typedEnv: true,
  },
};

export default nextConfig;
