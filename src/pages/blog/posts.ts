import type { GhostPost } from '@tryghost/content-api';

type Article = GhostPost & { headings: { id: string; text: string; level: number }[] };
const snapshots = import.meta.glob<Article[]>('./posts.generated.json', { eager: true, import: 'default' });
export const posts = Object.values(snapshots).flat();
