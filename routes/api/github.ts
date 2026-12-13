interface Repository {
  fork: boolean;
}

interface PRPlusIssue {
  total_count: number;
}

async function fetchGitHubJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Accept": "application/vnd.github+json",
      "User-Agent": "siddh34-portfolio",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status}`);
  }

  return await response.json() as T;
}

export const handler = {
  async GET(): Promise<Response> {
    const username = "siddh34";
    try {
      const response_pr = await fetchGitHubJson<PRPlusIssue>(
        `https://api.github.com/search/issues?q=is:pr+author:${username}&sort=created&order=desc`,
      );
      const response_issues = await fetchGitHubJson<PRPlusIssue>(
        `https://api.github.com/search/issues?q=is:issue+author:${username}&sort=created&order=desc`,
      );
      const repos = await fetchGitHubJson<Repository[]>(
        `https://api.github.com/users/${username}/repos`,
      );
      const forks = repos.filter((repo) => repo.fork === true);

      return new Response(
        JSON.stringify({
          PRs: response_pr.total_count,
          Issues: response_issues.total_count,
          Forks: forks.length,
        }),
      );
    } catch (error) {
      console.error(error);
      return new Response("Error fetching PRs", { status: 500 });
    }
  },
};
