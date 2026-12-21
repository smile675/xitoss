/**
 * Only the Cloudflare build of `master` is production. Cloudflare Workers Builds sets
 * WORKERS_CI_BRANCH; local builds don't, so they count as non-production (noindex, samples
 * allowed). See DEVELOPMENT_GUIDE §12.3.
 */
export function isProductionBuild(): boolean {
  return process.env.WORKERS_CI_BRANCH === 'master';
}
