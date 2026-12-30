
import { useState, useEffect } from "react";

import {
  ArrowUpRight,
  Code2,
  Star,
  GitFork,
  Folder,
  Users,
} from "lucide-react";

import {
  getGitHubStats,
} from "../api/github.api";

function GitHub() {

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchStats = async () => {

    try {

      setLoading(true);

      setError("");

      const response = await getGitHubStats();

      setData(response.data);

    } catch (error) {

      setError(
        "GitHub statistics are temporarily unavailable."
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (

    <div
      id="github"
      data-section
      data-theme="light"
      className="min-h-screen bg-cream px-[7%] py-28 text-dark"
    >

      <div className="mx-auto max-w-[1600px]">

        {/* Section Header */}

        <div className="flex items-center justify-between border-b border-dark/20 pb-6">

          <p className="text-xs tracking-[4px]">
            05 / DEVELOPER ACTIVITY
          </p>

          <p className="text-xs tracking-[2px] text-dark/50">
            GITHUB
          </p>

        </div>

        {/* Heading */}

        <div className="py-16">

          <h2 className="font-heading text-7xl leading-[0.85] md:text-9xl lg:text-[140px]">

            Beyond the

            <span className="block italic text-[#8b7459]">
              commits.
            </span>

          </h2>

          <p className="mt-8 max-w-xl leading-relaxed text-dark/65">
            A glimpse into my development activity,
            projects and continuous learning.
          </p>

        </div>

        {/* Loading */}

        {loading && (

          <div className="animate-pulse space-y-5">

            <div className="h-64 rounded-xl bg-dark/10" />

            <div className="grid gap-5 md:grid-cols-3">

              {[1, 2, 3].map((item) => (

                <div
                  key={item}
                  className="h-40 rounded-xl bg-dark/10"
                />

              ))}

            </div>

          </div>

        )}

        {/* Error */}

        {error && (

          <div className="rounded-xl border border-dark/20 p-10 text-center">

            <p>{error}</p>

            <button
              onClick={fetchStats}
              className="mt-5 cursor-pointer rounded-full bg-dark px-6 py-3 text-sm text-cream"
            >
              Try Again
            </button>

          </div>

        )}

        {/* GitHub Data */}

        {!loading && !error && data && (

          <div>

            {/* Profile Card */}

            <div className="rounded-2xl bg-dark p-7 text-cream md:p-12">

              <div className="flex flex-wrap items-center justify-between gap-6">

                <div className="flex items-center gap-5">

                  <img
                    src={data.profile.avatar}
                    alt={data.profile.username}
                    className="h-16 w-16 rounded-full border border-cream/20 md:h-20 md:w-20"
                  />

                  <div>

                    <h3 className="font-heading text-4xl md:text-5xl">
                      {data.profile.name ||
                        data.profile.username}
                    </h3>

                    <p className="mt-2 text-sm text-cream/50">
                      @{data.profile.username}
                    </p>

                  </div>

                </div>

                <a
                  href={data.profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full border border-cream/30 px-6 py-3 text-sm transition hover:bg-cream hover:text-dark"
                >
                  View GitHub
                  <ArrowUpRight size={18} />
                </a>

              </div>

              {/* Statistics */}

              <div className="mt-10 grid grid-cols-2 gap-8 border-y border-cream/15 py-10 lg:grid-cols-4">

                {[
                  {
                    title: "Public Repositories",
                    value: data.profile.publicRepos,
                    icon: Folder,
                  },
                  {
                    title: "Followers",
                    value: data.profile.followers,
                    icon: Users,
                  },
                  {
                    title: "Following",
                    value: data.profile.following,
                    icon: Users,
                  },
                  {
                    title: "Stars Earned",
                    value: data.profile.totalStars,
                    icon: Star,
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (

                    <div key={item.title}>

                      <Icon
                        size={20}
                        className="text-sand"
                      />

                      <h3 className="mt-4 font-heading text-6xl md:text-7xl">
                        {item.value}
                      </h3>

                      <p className="mt-2 text-xs text-cream/50">
                        {item.title}
                      </p>

                    </div>

                  );

                })}

              </div>

              {/* Languages */}

              <div className="mt-10">

                <p className="text-xs tracking-[3px] text-sand">
                  PRIMARY REPOSITORY LANGUAGES
                </p>

                <div className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">

                  {data.languages
                    .slice(0, 8)
                    .map((language) => (

                      <div key={language.name}>

                        <div className="mb-3 flex justify-between text-sm">

                          <p>{language.name}</p>

                          <p className="text-sand">
                            {language.percentage}%
                          </p>

                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-cream/10">

                          <div
                            style={{
                              width:
                                `${language.percentage}%`,
                            }}
                            className="h-full rounded-full bg-sand"
                          />

                        </div>

                      </div>

                    ))}

                </div>

                {data.languages.length === 0 && (
                  <p className="mt-4 text-sm text-cream/50">
                    No language data available.
                  </p>
                )}

              </div>

            </div>

            {/* Recent Repositories */}

            <div className="mt-20">

              <div className="flex items-center justify-between border-b border-dark/20 pb-6">

                <h3 className="font-heading text-4xl md:text-6xl">
                  Recent repositories.
                </h3>

                <Code2 size={28} />

              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {data.repositories.map((repo) => (

                  <a
                    key={repo.id}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-56 flex-col rounded-xl border border-dark/20 p-7 transition duration-300 hover:bg-dark hover:text-cream"
                  >

                    <div className="flex items-center justify-between">

                      <Folder size={24} />

                      <ArrowUpRight
                        size={22}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />

                    </div>

                    <h4 className="mt-7 break-words font-heading text-3xl">
                      {repo.name}
                    </h4>

                    <p className="mt-3 line-clamp-3 text-sm opacity-60">
                      {repo.description ||
                        "Explore this project on GitHub."}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-5 pt-6 text-xs opacity-70">

                      {repo.language && (
                        <p>{repo.language}</p>
                      )}

                      <div className="flex items-center gap-1.5">
                        <Star size={14} />
                        {repo.stars}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <GitFork size={14} />
                        {repo.forks}
                      </div>

                    </div>

                  </a>

                ))}

              </div>

              {data.repositories.length === 0 && (
                <p className="mt-5">
                  No public repositories available.
                </p>
              )}

            </div>

            <p className="mt-10 text-xs text-dark/40">
              Last synced:{" "}
              {new Date(
                data.lastUpdated
              ).toLocaleString()}
            </p>

          </div>

        )}

      </div>

    </div>

  );

}

export default GitHub;


