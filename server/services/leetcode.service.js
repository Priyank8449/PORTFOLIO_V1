
let cachedData = null;
let lastFetched = 0;

const CACHE_DURATION = 60 * 60 * 1000;

export const getLeetCodeData = async () => {

  if (
    cachedData &&
    Date.now() - lastFetched < CACHE_DURATION
  ) {
    return cachedData;
  }

  const username = process.env.LEETCODE_USERNAME;

  if (!username) {
    throw new Error("LeetCode username is missing");
  }

  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username

        profile {
          ranking
          userAvatar
          realName
        }

        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }

      allQuestionsCount {
        difficulty
        count
      }
    }
  `;

  const response = await fetch(
    "https://leetcode.com/graphql/",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "User-Agent": "PriyankPortfolio",
      },

      body: JSON.stringify({
        query,
        variables: {
          username,
        },
      }),

      signal: AbortSignal.timeout(15000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `LeetCode API error: ${response.status}`
    );
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error("LeetCode GraphQL request failed");
  }

  const user = result.data?.matchedUser;

  if (!user) {
    throw new Error("LeetCode user not found");
  }

  const solved = user.submitStats.acSubmissionNum;

  const totalQuestions =
    result.data.allQuestionsCount;

  const getCount = (array, difficulty) => {
    return (
      array.find(
        (item) => item.difficulty === difficulty
      )?.count || 0
    );
  };

  const data = {
    username: user.username,

    name: user.profile.realName,

    avatar: user.profile.userAvatar,

    ranking: user.profile.ranking,

    profileUrl:
      `https://leetcode.com/u/${encodeURIComponent(username)}/`,

    totalSolved: getCount(solved, "All"),

    easySolved: getCount(solved, "Easy"),

    mediumSolved: getCount(solved, "Medium"),

    hardSolved: getCount(solved, "Hard"),

    totalEasy: getCount(totalQuestions, "Easy"),

    totalMedium: getCount(totalQuestions, "Medium"),

    totalHard: getCount(totalQuestions, "Hard"),

    totalQuestions: getCount(totalQuestions, "All"),

    lastUpdated: new Date().toISOString(),
  };

  cachedData = data;

  lastFetched = Date.now();

  return data;
};
