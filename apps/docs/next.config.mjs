import { createMDX } from 'fumadocs-mdx/next';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  turbopack: {
    resolveAlias: {
      // MDX content lives in ../../content/docs/ (outside the app directory).
      // Turbopack resolves modules starting from the file's directory, so it
      // can't find packages installed under this app's node_modules/.
      // Alias lucide-react so external MDX files can import it.
      'lucide-react': './node_modules/lucide-react',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'objectstack.ai',
      },
    ],
  },
  async redirects() {
    // Pages that moved, each answered with a permanent redirect in every locale.
    // Build section restructure: pages moved into data/, interface/, automation/ subgroups.
    const moved = [
      ['/docs/build/data-model', '/docs/build/data'],
      ['/docs/build/views', '/docs/build/interface/views'],
      ['/docs/build/actions', '/docs/build/interface/actions'],
      ['/docs/build/flows', '/docs/build/automation/flows'],
      // Edition layer: Quickstart became the Community path of Start, License &
      // Pricing moved into Editions, and Extend Existing Systems into Build.
      ['/docs/quickstart', '/docs/start/community'],
      ['/docs/resources/license', '/docs/editions/license'],
      ['/docs/extend-existing-systems', '/docs/build/extend-existing-systems'],
      // Roles became positions in the 13/14 release docs (aba6c4b), without a
      // redirect; Search Console still lists the old URL as a 404 per locale.
      ['/docs/configure/permissions/roles', '/docs/configure/permissions/positions'],
      // The download page left with the product code (#38). Community is
      // installed from the command line, as the page it points at shows.
      ['/download', '/docs/start/community'],
    ];
    return moved.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `/:lang${source}`, destination: `/:lang${destination}`, permanent: true },
    ]);
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.mdx',
        destination: '/llms.mdx/docs/:path*',
      },
    ];
  },
};

export default withMDX(config);
