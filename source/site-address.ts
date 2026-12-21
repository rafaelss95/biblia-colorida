import type { SiteAddress } from '#source/site-url';

export const siteAddress: SiteAddress = {
  branch: typeof process === 'undefined' ? null : (process.env.WORKERS_CI_BRANCH ?? null),
  productionBranch: 'main',
  productionHost: 'biblia-colorida.espacocriativo.workers.dev',
  workerHost: 'biblia-colorida.espacocriativo.workers.dev',
};
