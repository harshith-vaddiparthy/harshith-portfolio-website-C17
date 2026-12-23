import { SITE, PROFILE_SUMMARY, FAQS, SERVICES, SKILLS, CERTIFICATIONS, EDUCATION } from '../data/profile';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface PageSchemaOptions {
  canonicalUrl: string;
  title: string;
  description: string;
  pageType?: 'ProfilePage' | 'WebPage' | 'CollectionPage' | 'ContactPage';
  breadcrumbs?: BreadcrumbItem[];
  includeFaq?: boolean;
  includeServices?: boolean;
}

export function buildJsonLdGraph(options: PageSchemaOptions) {
  const {
    canonicalUrl,
    title,
    description,
    pageType = 'WebPage',
    breadcrumbs = [{ name: 'Home', url: SITE.url }],
    includeFaq = false,
    includeServices = false,
  } = options;

  const personNode = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.name,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    image: `${SITE.url}/og-image.png`,
    jobTitle: 'AI Consultant & Applied AI Trainer',
    description: PROFILE_SUMMARY.directAnswerSummary,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    sameAs: [SITE.linkedin, SITE.url],
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Harshith Ventures',
        description: 'AI Consulting, Corporate AI Enablement & Venture Advisory',
      },
      {
        '@type': 'Organization',
        name: 'Outskill',
      },
    ],
    memberOf: [
      {
        '@type': 'Organization',
        name: 'Forbes Technology Council',
      },
    ],
    alumniOf: EDUCATION.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.institution,
    })),
    knowsAbout: SKILLS,
    hasCredential: CERTIFICATIONS.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.name,
      credentialCategory: cert.category,
    })),
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.shortTitle,
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#person` },
    inLanguage: 'en-US',
  };

  const webPageNode: Record<string, unknown> = {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#person` },
    mainEntity: { '@id': `${SITE.url}/#person` },
    dateModified: SITE.lastUpdated,
    inLanguage: 'en-US',
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  const graph: Record<string, unknown>[] = [personNode, websiteNode, webPageNode, breadcrumbNode];

  if (includeFaq) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (includeServices) {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${SITE.url}/#services`,
      name: 'AI Consulting & Corporate Training Services',
      provider: { '@id': `${SITE.url}/#person` },
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: { '@id': `${SITE.url}/#person` },
        areaServed: 'Worldwide',
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
