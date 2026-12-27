/**
 * Logo shown for each technology, keyed by its WordPress slug. Files live in
 * /public/tech. Tools without a usable logo of their own get a plain icon, and
 * a technology added later in WordPress falls back to default.svg.
 */
const LOGOS: Record<string, string> = {
  'conversion-api': 'meta',
  'custom-plugin': 'plugin',
  elementor: 'elementor',
  'google-ads': 'google-ads',
  'google-analytics': 'google-analytics',
  'google-business-profile': 'google-business-profile',
  'google-merchant-center': 'google',
  'google-search-console': 'google-search-console',
  'google-tag-manager': 'google-tag-manager',
  'internal-linking': 'internal-linking',
  javascript: 'javascript',
  klaviyo: 'email',
  'looker-studio': 'looker',
  'meta-ads': 'meta',
  'meta-pixel': 'meta',
  'next-js': 'nextjs',
  nextjs: 'nextjs',
  node: 'node',
  'node-js': 'node',
  oauth: 'oauth',
  paypal: 'paypal',
  php: 'php',
  'pinterest-business-manager': 'pinterest',
  plugin: 'plugin',
  react: 'react',
  'rest-api': 'rest-api',
  'schema-markup': 'schema-markup',
  stripe: 'stripe',
  webhook: 'webhook',
  woocommerce: 'woocommerce',
  wordpress: 'wordpress',
};

export function techLogo(slug: string): string {
  return `/tech/${LOGOS[slug] ?? 'default'}.svg`;
}
