export const reportGroups = [
  {
    title: 'Traffic & audience',
    icon: 'region',
    items: [
      ['overview', 'Traffic overview'],
      ['traffic', 'Acquisition'],
      ['audience', 'Audience & map'],
    ],
  },
  {
    title: 'Content & discovery',
    icon: 'insight',
    items: [
      ['pages', 'Content engagement'],
      ['seo', 'Search performance'],
      ['insights', 'Trends & insights'],
    ],
  },
  {
    title: 'Contact & visits',
    icon: 'diagnostic',
    items: [
      ['leads', 'Contact actions'],
      ['live', 'Live activity'],
      ['journeys', 'Consented journeys'],
    ],
  },
];
export const reportItems = new Map(
  reportGroups.flatMap((group) => group.items.map(([id, name]) => [id, name] as const)),
);
export function reportHref(id: string, demo: boolean, days?: number) {
  return (
    '/admin/?' +
    new URLSearchParams({
      view: 'report',
      report: id,
      ...(demo ? { demo: '1' } : {}),
      ...(days ? { days: String(days) } : {}),
    })
      .toString()
      .replaceAll('&', '&amp;')
  );
}
