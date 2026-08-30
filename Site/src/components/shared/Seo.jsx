import { Helmet } from "react-helmet-async";
import { SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl } from "../../lib/seo";

// Shared per-route <Helmet> wrapper — title, description, canonical, and
// OG/Twitter tags in one place so every page that needs SEO metadata (Fase 6
// scope: Home, CategoryDetail, Categories, ProsList, About, Contact,
// ProDashboard) follows the same shape instead of hand-rolling <meta> tags
// seven times. `children` is for page-specific extras, mainly a JSON-LD
// <script> block (see Home.jsx / CategoryDetail.jsx).
export default function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  children,
}) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {children}
    </Helmet>
  );
}
