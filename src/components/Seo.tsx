import React from "react";
import { Helmet } from "react-helmet-async";
import { meta } from "../content_option";

export const SITE_URL = "https://www.emmanuelu.com";
export const DEFAULT_OG_IMAGE =
  "https://oculair.b-cdn.net/media/portfolio-branton-poster.jpg";

interface SeoProps {
  /** Page title without the site suffix; omit for the site default. */
  title?: string;
  description?: string;
  /** Route path, e.g. "/about". Used for canonical and og:url. */
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  /** Extra JSON-LD objects for this page. */
  schema?: Record<string, unknown>[];
}

/**
 * One place for per-page head tags. Rendered by every page so the prerendered
 * HTML (and share previews) carry the right title, canonical and card per URL.
 */
export const Seo = ({
  title,
  description = meta.description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  schema = [],
}: SeoProps) => {
  const fullTitle = title ? `${title} | Emmanuel Umukoro` : meta.title;
  const url = `${SITE_URL}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={url} />
      )}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Emmanuel Umukoro" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json">
          {/* Escape "<" so CMS text can never close the script tag early. */}
          {JSON.stringify(s).replace(/</g, "\\u003c")}
        </script>
      ))}
    </Helmet>
  );
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emmanuel Umukoro",
  url: `${SITE_URL}/`,
  jobTitle: "Creative Technologist & Designer",
  worksFor: { "@type": "Organization", name: "Oculair Media" },
  sameAs: [
    "https://github.com/oculairmedia",
    "https://www.linkedin.com/in/emmanuel-umukoro-50b45597",
    "https://x.com/emanuvaderland",
  ],
};

export default Seo;
