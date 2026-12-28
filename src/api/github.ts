import type { Repository } from '../types';

export type GitHubErrorCode = 'not-found' | 'rate-limit' | 'network' | 'api';

export class GitHubError extends Error {
  constructor(public readonly code: GitHubErrorCode) {
    super(code);
    this.name = 'GitHubError';
  }
}

/** Carica tutte le pagine prima di restituire i repository non fork. */
export async function fetchRepositories(username: string, signal?: AbortSignal): Promise<Repository[]> {
  const repositories: Repository[] = [];
  const perPage = 100;

  for (let page = 1; ; page += 1) {
    let response: Response;
    try {
      const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&page=${page}`;
      response = await fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      });
    } catch (error) {
      if (signal?.aborted) throw error;
      throw new GitHubError('network');
    }

    if (response.status === 404) throw new GitHubError('not-found');
    if (response.status === 429 || (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0')) {
      throw new GitHubError('rate-limit');
    }
    if (!response.ok) throw new GitHubError('api');

    let pageRepositories: Repository[];
    try {
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error('Risposta inattesa');
      pageRepositories = data as Repository[];
    } catch (error) {
      if (signal?.aborted) throw error;
      throw new GitHubError('api');
    }

    repositories.push(...pageRepositories.filter((repository) => !repository.fork));
    if (pageRepositories.length < perPage) return repositories;
  }
}
