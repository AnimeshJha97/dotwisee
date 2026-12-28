// Structured data (schema.org JSON-LD) shared by the pages. Every page points at the same
// Organization and Person through @id, so search engines read them as one publisher and one author.
import type { PostMeta } from "./posts";
import { site, topicOf } from "./site";

export const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const authorId = `${site.url}/about#author`;

const logo = { "@type": "ImageObject", url: `${site.url}/icon.svg` };

export function organization() {
  return {
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo,
    description: site.description,
    parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
    ...(site.profiles.length ? { sameAs: site.profiles } : {}),
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": orgId },
  };
}

const hasPersonAuthor = Boolean(process.env.NEXT_PUBLIC_AUTHOR_NAME);

/** The site's default author, or the publisher itself while no author name is set. */
export function siteAuthor() {
  if (!hasPersonAuthor) return { "@id": orgId };
  return {
    "@type": "Person",
    "@id": authorId,
    name: site.author,
    url: `${site.url}/about`,
    worksFor: { "@id": orgId },
    ...(site.authorProfiles.length ? { sameAs: site.authorProfiles } : {}),
  };
}

/** The default author as a node of its own; nothing while no author name is set. */
export function authorNodes() {
  return hasPersonAuthor ? [siteAuthor()] : [];
}

/** Breadcrumb trail. Paths are site-relative; the last item is the current page. */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function postList(posts: PostMeta[]) {
  return {
    "@type": "ItemList",
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/posts/${p.slug}`,
      name: p.title,
    })),
  };
}

function yearsCovered(post: PostMeta): string | undefined {
  const years = post.charts
    .flatMap((c) => c.x ?? [])
    .map(Number)
    .filter((y) => Number.isInteger(y) && y > 1000 && y < 2200);
  if (post.dataYear) years.push(post.dataYear);
  if (!years.length) return undefined;
  const from = Math.min(...years);
  const to = Math.max(...years);
  return from === to ? String(from) : `${from}/${to}`;
}

/** Everything about one post: article, the data behind its charts, questions and breadcrumbs. */
export function postGraph(post: PostMeta, image: string) {
  const url = `${site.url}/posts/${post.slug}`;
  const datasetId = `${url}#data`;
  const hasData = post.charts.length > 0 && post.sources.length > 0 && !post.sample;
  const topic = post.tags[0] ? topicOf(post.tags[0]) : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        image: [image],
        author: post.author ? { "@type": "Person", name: post.author, url: `${site.url}/about` } : siteAuthor(),
        publisher: { "@id": orgId },
        mainEntityOfPage: url,
        isPartOf: { "@id": websiteId },
        inLanguage: "en",
        ...(topic ? { articleSection: topic.name } : {}),
        keywords: post.tags.join(", "),
        ...(post.sources.length ? { isBasedOn: post.sources } : {}),
        ...(hasData ? { about: { "@id": datasetId } } : {}),
      },
      ...(hasData
        ? [
            {
              "@type": "Dataset",
              "@id": datasetId,
              name: post.charts[0].title ?? post.title,
              description: `${post.summary} Figures compiled by ${site.name} from the public datasets listed as sources.`,
              url,
              creator: { "@id": orgId },
              isBasedOn: post.sources,
              isAccessibleForFree: true,
              ...(yearsCovered(post) ? { temporalCoverage: yearsCovered(post) } : {}),
              variableMeasured: [...new Set(post.charts.map((c) => c.title).filter(Boolean))],
            },
          ]
        : []),
      ...(post.faq.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#questions`,
              mainEntity: post.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
      breadcrumbs([
        { name: "Home", path: "" },
        ...(topic ? [{ name: topic.name, path: `/topics/${topic.tag}` }] : []),
        { name: post.title, path: `/posts/${post.slug}` },
      ]),
      organization(),
      website(),
    ],
  };
}
