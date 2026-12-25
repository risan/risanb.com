const SITE = 'https://risanb.com';

export const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE}/about/#risan`,
  name: 'Risan Bagja',
  url: `${SITE}/about/`,
  sameAs: ['https://github.com/risan', 'https://blog.risanb.com'],
};

/** The place of a page in the site, from the section down to the page itself. */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: SITE + path,
    })),
  };
}
