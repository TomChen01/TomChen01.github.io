export const papers = {
  imaging: {
    authors: ['Zhangtianyi Chen', 'Hongyi Chen', 'Juexiao Zhou'],
    title: 'AI algorithms and systems resilient to cyber-attacks for privacy-preserving imaging: a mini review',
    href: '/about/privacy-preserving-imaging/',
    venue: 'Frontiers in Imaging',
    status: '14 Dec 2026',
    source: 'https://doi.org/10.3389/fimag.2026.1951095',
    label: 'DOI',
    pdf: 'https://www.frontiersin.org/journals/imaging/articles/10.3389/fimag.2026.1951095/pdf',
  },
  eesh: {
    authors: ['Hongyi Chen'],
    title: 'Field-Specific Visual Readouts and Selective VLM Review for In-Car Scene Understanding',
    href: '/reports/eesh-track-b.pdf',
    venue: 'ICSE 2027 · ISU-Challenge, Track B',
    status: 'Provisionally accepted',
    source: 'https://isu-challenge.github.io/',
    label: 'Challenge',
    pdf: '/reports/eesh-track-b.pdf',
  },
  skingpt: {
    authors: ['Zhangtianyi Chen', 'Yuhao Shen', 'Florensia Widjaja', 'Yan Xu', 'Liyuan Sun', 'Zijian Wang', 'Hongyi Chen', 'Wufei Dai', 'Juexiao Zhou'],
    title: 'SkinGPT-X: A Self-Evolving Collaborative Multi-Agent System for Transparent and Trustworthy Dermatological Diagnosis',
    href: '/projects/7-skingpt-x/',
    venue: 'Nature Communications',
    status: 'Under review',
    source: 'https://arxiv.org/abs/2603.26122',
    label: 'arXiv',
    pdf: 'https://arxiv.org/pdf/2603.26122',
  },
};

export type PublicationKey = keyof typeof papers;

export function publicationData(key: PublicationKey, site: string) {
  const paper = papers[key];
  const pdf = new URL(paper.pdf, site).href;
  const url = key === 'eesh' ? pdf : paper.source;
  return {
    '@type': key === 'eesh' ? 'Report' : 'ScholarlyArticle',
    '@id': url,
    url,
    name: paper.title,
    author: paper.authors.map(name => ({
      '@type': 'Person',
      name,
      ...(name === 'Hongyi Chen' ? { '@id': new URL('/#person', site).href } : {}),
    })),
    encoding: { '@type': 'MediaObject', contentUrl: pdf, encodingFormat: 'application/pdf' },
    ...(key === 'imaging' ? {
      datePublished: '2026-12-14',
      identifier: paper.source,
      isPartOf: { '@type': 'Periodical', name: paper.venue },
    } : {
      creativeWorkStatus: key === 'skingpt' ? 'Preprint · ' + paper.status : paper.status,
    }),
  };
}
