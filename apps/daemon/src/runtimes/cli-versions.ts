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

/** Major version from a CLI version string, or null when it is not semver. */
export function majorFromVersionString(version: string | null | undefined): number | null {
  const semver = String(version ?? '').match(/(\d+)\.\d+\.\d+/);
  return semver ? Number(semver[1]) : null;
}

/** Major version of the detected CLI, or null when it was never probed. */
export function getAgentCliMajorVersion(agentId: string): number | null {
  return majorFromVersionString(agentCliVersions.get(agentId));
}
