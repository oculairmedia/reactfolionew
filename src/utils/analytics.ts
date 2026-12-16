// Umami custom events. Page views, Web Vitals and JS errors are collected by the tracker
// itself (see index.html). This adds the interactions page views can't show.
type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Props) => void };
  }
}

export function track(event: string, data?: Props) {
  if (typeof window === 'undefined') return;
  try {
    window.umami?.track(event, data);
  } catch {
    /* analytics must never break the page */
  }
}

const SITE_HOSTS = new Set(['emmanuelu.com', 'www.emmanuelu.com', 'localhost', '127.0.0.1']);

function linkKind(href: string): { kind: string; target: string } | null {
  if (href.startsWith('mailto:')) return { kind: 'email', target: 'email' };
  if (href.startsWith('tel:')) return { kind: 'phone', target: 'phone' };
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || SITE_HOSTS.has(url.hostname) || url.hostname === window.location.hostname) return null;
  const host = url.hostname.replace(/^www\./, '');
  const social = ['linkedin.com', 'github.com', 'twitter.com', 'x.com', 'instagram.com', 'behance.net', 'dribbble.com', 'facebook.com'];
  return { kind: social.some((s) => host.endsWith(s)) ? 'social' : 'outbound', target: host };
}

function currentProject(): string | undefined {
  const m = window.location.pathname.match(/^\/projects\/([^/]+)/);
  return m?.[1];
}

let installed = false;

export function installAnalytics() {
  if (installed || typeof window === 'undefined') return;
  installed = true;

  // Outbound, social and email links, wherever they are on the page.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const kind = linkKind(href);
    if (kind) {
      track(`${kind.kind}_click`, { target: kind.target, from: window.location.pathname, project: currentProject() });
      return;
    }
    // Project cards and the next-project link.
    const project = href.match(/^\/projects\/([^/?#]+)/)?.[1];
    if (project) {
      const where = a.classList.contains('next-project') ? 'next_project' : (a.closest('.portfolio-grid, .work-grid') ? 'grid' : 'link');
      track('project_open', { project, from: window.location.pathname, where });
    }
  }, { capture: true });

  // Scroll depth on project pages: 25 / 50 / 75 / 100, once each per page view.
  let marks = new Set<number>();
  let lastPath = window.location.pathname;
  const onScroll = () => {
    const project = currentProject();
    if (!project) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const pct = Math.round((window.scrollY / max) * 100);
    for (const mark of [25, 50, 75, 100]) {
      if (pct >= mark && !marks.has(mark)) {
        marks.add(mark);
        track('scroll_depth', { project, depth: mark });
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Visible reading time per project. Hidden time is excluded and each interval is
  // reported once: hiding the tab flushes what has accumulated, then the clock pauses.
  let visibleMs = 0;
  let resumedAt: number | null = document.visibilityState === 'visible' ? performance.now() : null;
  const pause = () => { if (resumedAt !== null) { visibleMs += performance.now() - resumedAt; resumedAt = null; } };
  const resume = () => { if (resumedAt === null) resumedAt = performance.now(); };
  const flushRead = () => {
    const m = lastPath.match(/^\/projects\/([^/]+)/);
    pause();
    if (m) {
      const seconds = Math.round(visibleMs / 1000);
      if (seconds >= 3) {
        track('project_read', { project: m[1], seconds, depth: Math.max(0, ...marks) });
        visibleMs = 0; // consume what was reported; sub-threshold time keeps accumulating
      }
    }
  };
  const onRoute = () => {
    if (window.location.pathname === lastPath) return;
    flushRead();
    lastPath = window.location.pathname;
    visibleMs = 0;
    marks = new Set();
    if (document.visibilityState === 'visible') resume();
  };
  for (const method of ['pushState', 'replaceState'] as const) {
    const original = history[method];
    history[method] = function (this: History, ...args: Parameters<History['pushState']>) {
      const result = original.apply(this, args);
      queueMicrotask(onRoute);
      return result;
    } as History['pushState'];
  }
  window.addEventListener('popstate', onRoute);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushRead();
    else resume();
  });

  // Videos in case studies: first play only.
  document.addEventListener('play', (e) => {
    const v = e.target as HTMLVideoElement;
    if (!(v instanceof HTMLVideoElement) || v.dataset.tracked) return;
    if (v.autoplay && v.muted) return; // ambient loops aren't an intent signal
    v.dataset.tracked = '1';
    track('video_play', { project: currentProject(), src: (v.currentSrc || '').split('/').pop() });
  }, { capture: true });

  // Theme toggle.
  document.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t?.classList?.contains('theme-controller')) track('theme_change', { theme: t.checked ? 'light' : 'dark' });
  }, { capture: true });
}
