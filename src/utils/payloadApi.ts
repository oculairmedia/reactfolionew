import baken from '../content/portfolio/baken.json';
import type {
  PayloadQueryOptions,
  Project,
  PortfolioItem,
  SiteSettings,
  HomeIntro,
  AboutData,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'https://cms2.emmanuelu.com/api';

interface PayloadResponse {
  docs?: unknown[];
  [key: string]: unknown;
}

const COMPRESSED_PORTFOLIO_MEDIA: Record<
  string,
  { img: string; poster: string }
> = {
  "aquatic-resonance": {
    img: "https://oculair.b-cdn.net/media/portfolio-aquatic-resonance-preview.mp4",
    poster: "https://oculair.b-cdn.net/media/portfolio-aquatic-resonance-poster.jpg",
  },
  binmetrics: {
    img: "https://oculair.b-cdn.net/media/portfolio-binmetrics-preview.mp4",
    poster: "https://oculair.b-cdn.net/media/portfolio-binmetrics-poster.jpg",
  },
  branton: {
    img: "https://oculair.b-cdn.net/media/portfolio-branton-preview.mp4",
    poster: "https://oculair.b-cdn.net/media/portfolio-branton-poster.jpg",
  },
  "voices-unheard": {
    img: "https://oculair.b-cdn.net/media/portfolio-voices-unheard-preview.mp4",
    poster: "https://oculair.b-cdn.net/media/portfolio-voices-unheard-poster.jpg",
  },
};

function withCompressedPortfolioMedia(item: PortfolioItem): PortfolioItem {
  const compressed = COMPRESSED_PORTFOLIO_MEDIA[item.id];
  return compressed ? { ...item, ...compressed, isVideo: true } : item;
}

async function fetchFromPayload(endpoint: string): Promise<PayloadResponse> {
  const url = `${API_URL}${endpoint}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json() as Promise<PayloadResponse>;
}

export async function getProjects(options: PayloadQueryOptions = {}): Promise<Project[]> {
  const params = new URLSearchParams();
  const depth = options.depth !== undefined ? options.depth : 1;
  const limit = options.limit !== undefined ? options.limit : 100;

  params.append('limit', String(limit));
  if (options.page) params.append('page', String(options.page));
  if (options.sort) params.append('sort', options.sort);
  params.append('depth', String(depth));

  const queryString = params.toString();
  const endpoint = `/projects${queryString ? `?${queryString}` : ''}`;

  const data = await fetchFromPayload(endpoint);
  return (data.docs || []) as Project[];
}

export async function getProjectById(projectId: string): Promise<Project | null> {
  const endpoint = `/projects?where[id][equals]=${projectId}`;
  const data = await fetchFromPayload(endpoint);
  const docs = data.docs as Project[] | undefined;
  return docs?.[0] || null;
}

// The CMS owns portfolio text; card media is curated in the bundled content.
const localPortfolio = import.meta.glob('../content/portfolio/*.json', { eager: true }) as Record<string, { default?: PortfolioItem } & PortfolioItem>;
const localById: Record<string, PortfolioItem> = Object.fromEntries(
  Object.values(localPortfolio).map((m) => { const item = (m.default || m) as PortfolioItem; return [item.id, item]; }),
);
function withLocalMedia(item: PortfolioItem): PortfolioItem {
  const local = localById[item.id];
  if (!local) return item;
  return { ...item, img: local.img, isVideo: local.isVideo, poster: local.poster, link: local.link ?? item.link, order: local.order ?? item.order };
}

export async function getPortfolioItems(options: PayloadQueryOptions = {}): Promise<PortfolioItem[]> {
  const params = new URLSearchParams();
  const depth = options.depth !== undefined ? options.depth : 1;
  const limit = options.limit !== undefined ? options.limit : 100;

  params.append('limit', String(limit));
  if (options.page) params.append('page', String(options.page));
  if (options.sort) params.append('sort', options.sort);
  params.append('depth', String(depth));

  const queryString = params.toString();
  const endpoint = `/portfolio${queryString ? `?${queryString}` : ''}`;

  const data = await fetchFromPayload(endpoint);
  const items = ((data.docs || []) as PortfolioItem[]).map(withCompressedPortfolioMedia).map(withLocalMedia);
  if (options.page && options.page > 1) return items;
  // Keep the locally authored feature in place after the CMS refresh.
  const isBaken = (item: PortfolioItem) => item.id === baken.id || item.link === baken.link || item.slug === baken.id;
  const pinned = items.find(isBaken) || (baken as PortfolioItem);
  const featured = [pinned, ...items.filter(item => !isBaken(item))];
  return options.limit ? featured.slice(0, limit) : featured;
}

export async function getPortfolioItemById(portfolioId: string): Promise<PortfolioItem | null> {
  const endpoint = `/portfolio?where[id][equals]=${portfolioId}`;
  const data = await fetchFromPayload(endpoint);
  const docs = data.docs as PortfolioItem[] | undefined;
  return docs?.[0] ? withCompressedPortfolioMedia(docs[0]) : null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await fetchFromPayload('/globals/site-settings');
  return data as unknown as SiteSettings;
}

export async function getHomeIntro(): Promise<HomeIntro> {
  const data = await fetchFromPayload('/globals/home-intro');
  return data as unknown as HomeIntro;
}

export async function getAboutPage(): Promise<AboutData> {
  const data = await fetchFromPayload('/globals/about-page');
  return data as unknown as AboutData;
}

export async function searchProjectsByTag(tag: string): Promise<Project[]> {
  const endpoint = `/projects?where[tags][contains]=${encodeURIComponent(tag)}`;
  const data = await fetchFromPayload(endpoint);
  return (data.docs || []) as Project[];
}

export async function searchPortfolioByTag(tag: string): Promise<PortfolioItem[]> {
  const endpoint = `/portfolio?where[tags][contains]=${encodeURIComponent(tag)}`;
  const data = await fetchFromPayload(endpoint);
  return (data.docs || []) as PortfolioItem[];
}

export async function getAllProjectTags(): Promise<string[]> {
  const projects = await getProjects();
  const tagsSet = new Set<string>();

  projects.forEach(project => {
    if (project.tags && Array.isArray(project.tags)) {
      project.tags.forEach(tagObj => {
        if (tagObj.tag) {
          tagsSet.add(tagObj.tag);
        }
      });
    }
  });

  return Array.from(tagsSet);
}

export async function getAllPortfolioTags(): Promise<string[]> {
  const items = await getPortfolioItems();
  const tagsSet = new Set<string>();

  items.forEach(item => {
    if (item.tags && Array.isArray(item.tags)) {
      item.tags.forEach(tagObj => {
        if (tagObj.tag) {
          tagsSet.add(tagObj.tag);
        }
      });
    }
  });

  return Array.from(tagsSet);
}
