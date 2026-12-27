/**
 * Logo shown for each technology, keyed by its WordPress slug. Files live in
 * /public/tech. Tools without a usable logo of their own get a plain icon, and
 * a technology added later in WordPress shows its initials until it is added here.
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

export interface TechChip {
  /** Every technology this logo stands for, e.g. Meta Ads, Meta Pixel and Conversion API. */
  names: string[];
  /** Null when the technology has no logo here; the chip then shows its initials. */
  logo: string | null;
}

/** One chip per logo, so tools from the same company do not repeat it. */
export function techChips(items: { name: string; slug: string }[]): TechChip[] {
  const chips = new Map<string, TechChip>();
  for (const { name, slug } of items) {
    const file = LOGOS[slug];
    const key = file ?? slug;
    const chip = chips.get(key);
    if (chip) chip.names.push(name);
    else chips.set(key, { names: [name], logo: file ? `/tech/${file}.svg` : null });
  }
  return Array.from(chips.values());
}
