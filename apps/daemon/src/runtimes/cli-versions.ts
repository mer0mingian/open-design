/**
 * Agent CLI versions remembered by detection, for synchronous argv decisions.
 *
 * `buildArgs` cannot await a probe, so it reads this cache. Detection fills it
 * whenever it runs the bounded `--version` probe.
 */
export const agentCliVersions = new Map<string, string>();

export function rememberAgentCliVersion(
  agentId: string,
  version: string | null | undefined,
): void {
  if (typeof version === 'string' && version.length > 0) {
    agentCliVersions.set(agentId, version);
  }
}

/** Major version of the detected CLI, or null when it was never probed. */
export function getAgentCliMajorVersion(agentId: string): number | null {
  const version = agentCliVersions.get(agentId);
  if (!version) return null;
  // Prefer a full semver token; a stray leading number must not decide it.
  const semver = version.match(/(\d+)\.\d+\.\d+/);
  const major = semver ? Number(semver[1]) : Number(version.match(/\d+/)?.[0]);
  return Number.isFinite(major) ? major : null;
}
