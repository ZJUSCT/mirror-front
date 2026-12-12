export type NetworkMode = 0 | 1 | 2 | 3 | 4 | 5 | 'unknown';

export const campusNetworkEndpoint = import.meta.env.DEV
  ? '/api/is_campus_network/'
  : '/api/is_campus_network';

export function parseNetworkMode(payload: unknown): NetworkMode {
  switch (payload) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      return payload;
    default:
      return 'unknown';
  }
}

export function isCampusNetwork(mode: NetworkMode): boolean {
  return mode === 1 || mode === 2;
}
