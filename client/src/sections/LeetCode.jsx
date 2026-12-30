
import { useState, useEffect } from "react";

import {
  ArrowUpRight,
  Code2,
  Trophy,
  Target,
} from "lucide-react";

import {
  getLeetCodeStats,
} from "../api/leetcode.api";

import LeetCodeRing from "../components/LeetcodeRing";

function LeetCode() {

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const topics = [
    "Arrays",
    "Binary Search",
    "Linked Lists",
    "Hashing",
    "Recursion",
    "Sorting",
    "Bit Manipulation",
    "Mathematics",
  ];

  const fetchStats = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await getLeetCodeStats();

      setData(response.data);

    } catch (error) {

      console.error("LeetCode error:", error);

      setError(
        "LeetCode statistics are temporarily unavailable."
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
      id="leetcode"
      data-section
      data-theme="dark"
      className="min-h-screen bg-dark px-[7%] py-28 text-cream"
    >

      <div className="mx-auto max-w-[1600px]">

        {/* Section Header */}

        <div className="flex items-center justify-between border-b border-cream/20 pb-6">

          <p className="text-xs tracking-[4px] text-sand">
            06 / PROBLEM SOLVING
          </p>

          <p className="text-xs tracking-[3px] text-cream/50">
            LEETCODE
          </p>

        </div>

        {/* Heading */}

        <div className="py-16">

          <h2 className="font-heading text-7xl leading-[0.85] md:text-9xl lg:text-[140px]">

            Think. Solve.

            <span className="block italic text-sand">
              Repeat.
            </span>

          </h2>

          <p className="mt-8 max-w-xl leading-relaxed text-cream/60">

            Consistent problem solving.
            Stronger fundamentals.
            Better engineering.

          </p>

        </div>

        {/* Loading */}

        {loading && (

          <div className="h-96 animate-pulse rounded-2xl bg-charcoal" />

        )}

        {/* Error */}

        {error && (

          <div className="rounded-xl border border-cream/20 p-10 text-center">

            <p>{error}</p>

            <button
              onClick={fetchStats}
              className="mt-5 cursor-pointer rounded-full bg-cream px-6 py-3 text-sm text-dark"
            >
              Try Again
            </button>

          </div>

        )}

        {/* Statistics */}

        {!loading && !error && data && (

          <div>

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">

              {/* Solved Problems */}

              <div className="rounded-2xl border border-cream/10 bg-charcoal p-7 md:p-10">

                <p className="text-xs tracking-[3px] text-sand">
                  SOLVED PROBLEMS
                </p>

                <div className="mt-8 grid items-center gap-8 md:grid-cols-2">

                  <LeetCodeRing data={data} />

                  <div className="space-y-8">

                    {[
                      {
                        title: "Easy",
                        solved: data.easySolved,
                        total: data.totalEasy,
                        color: "#EDE4D3",
                      },
                      {
                        title: "Medium",
                        solved: data.mediumSolved,
                        total: data.totalMedium,
                        color: "#B59B7B",
                      },
                      {
                        title: "Hard",
                        solved: data.hardSolved,
                        total: data.totalHard,
                        color: "#78634C",
                      },
                    ].map((item) => (

                      <div key={item.title}>

                        <div className="flex items-center justify-between">

                          <p
                            className="text-sm"
                            style={{
                              color: item.color,
                            }}
                          >
                            {item.title}
                          </p>

                          <p className="font-heading text-3xl">

                            {item.solved}

                            <span className="ml-1 font-body text-xs text-cream/40">
                              / {item.total}
                            </span>

                          </p>

                        </div>

                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream/10">

                          <div
                            className="h-full rounded-full"
                            style={{
                              background: item.color,

                              width: `${Math.min(
                                (item.solved /
                                  (item.total || 1)) *
                                  100,
                                100
                              )}%`,
                            }}
                          />

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

              {/* Additional Statistics */}

              <div className="grid gap-5 sm:grid-cols-2">

                {[
                  {
                    title: "Total Solved",
                    value: data.totalSolved,
                    icon: Code2,
                  },
                  {
                    title: "Global Ranking",
                    value: data.ranking
                      ? `#${data.ranking.toLocaleString()}`
                      : "N/A",
                    icon: Trophy,
                  },
                  {
                    title: "Medium + Hard",
                    value:
                      data.mediumSolved +
                      data.hardSolved,
                    icon: Target,
                  },
                  {
                    title: "Primary Language",
                    value: "Java",
                    icon: Code2,
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.title}
                      className="rounded-xl border border-cream/15 p-6"
                    >

                      <Icon
                        size={22}
                        className="text-sand"
                      />

                      <h3 className="mt-5 break-words font-heading text-4xl md:text-5xl">
                        {item.value}
                      </h3>

                      <p className="mt-3 text-xs text-cream/50">
                        {item.title}
                      </p>

                    </div>

                  );

                })}

              </div>

            </div>

            {/* Problem Solving Topics */}

            <div className="mt-12 rounded-xl border border-cream/15 p-8">

              <p className="text-xs tracking-[3px] text-sand">
                PROBLEM SOLVING TOPICS
              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                {topics.map((topic) => (

                  <div
                    key={topic}
                    className="rounded-full border border-cream/20 px-5 py-3 text-xs transition hover:border-sand hover:text-sand"
                  >
                    {topic}
                  </div>

                ))}

              </div>

            </div>

            {/* Profile Link */}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6">

              <div>

                <p className="text-sm text-cream/60">
                  @{data.username}
                </p>

                <p className="mt-2 text-xs text-cream/30">

                  Last synced:{" "}

                  {new Date(
                    data.lastUpdated
                  ).toLocaleString()}

                </p>

              </div>

              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-full bg-cream px-7 py-4 text-sm font-medium text-dark transition hover:bg-sand"
              >

                View LeetCode Profile

                <ArrowUpRight size={20} />

              </a>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default LeetCode;



