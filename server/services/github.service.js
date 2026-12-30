
let cachedData = null;

let lastFetched = 0;

const CACHE_DURATION = 30 * 60 * 1000;

const fetchGitHub = async (url) => {

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "PriyankPortfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization =
      `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(
      `GitHub API error: ${response.status}`
    );
  }

  return response.json();
};

export const getGitHubData = async () => {

  // Return cached data if available

  if (
    cachedData &&
    Date.now() - lastFetched < CACHE_DURATION
  ) {
    return cachedData;
  }

  const username = process.env.GITHUB_USERNAME;

  if (!username) {
    throw new Error("GitHub username is missing");
  }

  const baseUrl =
    `https://api.github.com/users/${encodeURIComponent(username)}`;

  // Fetch profile

  const profile = await fetchGitHub(baseUrl);

  // Fetch all public repositories

  let repositories = [];

  let page = 1;

  while (true) {

    const data = await fetchGitHub(
      `${baseUrl}/repos?per_page=100&page=${page}&type=owner&sort=updated`
    );

    repositories = [...repositories, ...data];

    if (data.length < 100) {
      break;
    }

    page++;
  }

  // Exclude forked repositories

  const ownRepositories = repositories.filter(
    (repo) => !repo.fork
  );

  // Calculate total stars

  const totalStars = ownRepositories.reduce(
    (total, repo) =>
      total + repo.stargazers_count,
    0
  );

  // Calculate primary language distribution

  const languageCounts = {};

  ownRepositories.forEach((repo) => {

    if (repo.language) {

      languageCounts[repo.language] =
        (languageCounts[repo.language] || 0) + 1;

    }

  });

  const totalLanguages = Object.values(
    languageCounts
  ).reduce((sum, count) => sum + count, 0);

  const languages = Object.entries(languageCounts)
    .map(([name, count]) => ({
      name,
      percentage: Math.round(
        (count / totalLanguages) * 100
      ),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  // Recently updated repositories

  const recentRepositories = ownRepositories
    .slice(0, 6)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      updatedAt: repo.updated_at,
    }));

  const result = {

    profile: {
      username: profile.login,
      name: profile.name,
      avatar: profile.avatar_url,
      bio: profile.bio,
      url: profile.html_url,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      totalStars,
    },

    languages,

    repositories: recentRepositories,

    lastUpdated: new Date().toISOString(),

  };

  // Store response in cache

  cachedData = result;

  lastFetched = Date.now();

  return result;
};
