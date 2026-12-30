
import { useEffect } from "react";

import {
  useParams,
  Link,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Code2,
} from "lucide-react";

import projects from "../data/projects.js";
import projectDetails from "../data/projectDetails.js";

import useSmoothScroll from "../hooks/useSmoothScroll.js";

function ProjectDetails() {
  const { slug } = useParams();
  const { pathname } = useLocation();

  useSmoothScroll();

  const project = projects.find(
    (item) => item.slug === slug
  );

  const details = projectDetails[slug];

  const projectIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  if (!project || !details) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream text-dark">

        <h1 className="font-heading text-6xl">
          Project not found.
        </h1>

        <Link
          to="/"
          className="mt-8 rounded-full bg-dark px-7 py-4 text-cream"
        >
          Back to Portfolio
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-dark">

      {/* Navigation */}

      <div className="flex items-center justify-between border-b border-dark/15 px-[7%] py-6">

        <Link
          to="/"
          className="font-heading text-5xl font-bold italic"
        >
          P.
        </Link>

        <Link
          to="/#projects"
          className="flex items-center gap-3 text-sm"
        >
          Back to Portfolio
          <ArrowUpRight size={18} />
        </Link>

      </div>

      <div className="mx-auto max-w-[1600px] px-[7%]">

        {/* Project Hero */}

        <div className="py-16 md:py-24">

          <Link
            to="/#projects"
            className="flex items-center gap-3 text-xs tracking-[2px]"
          >
            <ArrowLeft size={18} />
            ALL PROJECTS
          </Link>

          <p className="mt-12 text-xs tracking-[4px] text-dark/60">
            PROJECT CASE STUDY — {project.year}
          </p>

          <h1 className="mt-5 font-heading text-7xl leading-[0.9] md:text-9xl lg:text-[150px]">
            {project.name}.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-dark/70">
            {project.description}
          </p>

          {/* Technology Tags */}

          <div className="mt-8 flex flex-wrap gap-3">

            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="rounded-full border border-dark/25 px-5 py-2 text-xs"
              >
                {tech}
              </div>
            ))}

          </div>

          {/* External Links */}

          <div className="mt-8 flex flex-wrap gap-4">

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full bg-dark px-7 py-4 text-sm text-cream"
              >
                Live Website
                <ArrowUpRight size={18} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full border border-dark px-7 py-4 text-sm"
              >
                <Code2 size={18} />
                Source Code
              </a>
            )}

          </div>

        </div>

        {/* Project Screenshot */}

        <div className="overflow-hidden rounded-xl border border-dark/15 bg-charcoal">

          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            className="w-full object-contain"
          />

        </div>

        {/* Project Metadata */}

        <div className="grid gap-8 border-b border-dark/20 py-10 md:grid-cols-3">

          <div>
            <p className="text-xs tracking-[3px] text-dark/50">
              ROLE
            </p>
            <h3 className="mt-3 font-heading text-3xl">
              {details.role}
            </h3>
          </div>

          <div>
            <p className="text-xs tracking-[3px] text-dark/50">
              PROJECT TYPE
            </p>
            <h3 className="mt-3 font-heading text-3xl">
              {details.type}
            </h3>
          </div>

          <div>
            <p className="text-xs tracking-[3px] text-dark/50">
              YEAR
            </p>
            <h3 className="mt-3 font-heading text-3xl">
              {project.year}
            </h3>
          </div>

        </div>

        {/* Overview */}

        <div className="border-b border-dark/20 py-20">

          <p className="text-xs tracking-[4px]">
            01 / PROJECT OVERVIEW
          </p>

          <h2 className="mt-6 font-heading text-6xl md:text-8xl">
            From idea to impact.
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-dark/70">
            {details.overview}
          </p>

        </div>

        {/* Problem and Solution */}

        <div className="border-b border-dark/20 py-20">

          <p className="text-xs tracking-[4px]">
            02 / PROBLEM & SOLUTION
          </p>

          <div className="mt-10 grid gap-12 md:grid-cols-2">

            <div>

              <h2 className="font-heading text-5xl">
                The Problem.
              </h2>

              <p className="mt-5 leading-relaxed text-dark/70">
                {details.problem}
              </p>

            </div>

            <div>

              <h2 className="font-heading text-5xl">
                The Solution.
              </h2>

              <p className="mt-5 leading-relaxed text-dark/70">
                {details.solution}
              </p>

            </div>

          </div>

        </div>

        {/* Core Features */}

        <div className="border-b border-dark/20 py-20">

          <p className="text-xs tracking-[4px]">
            03 / CORE FEATURES
          </p>

          <h2 className="mt-6 font-heading text-6xl md:text-8xl">
            Built with purpose.
          </h2>

          <div className="mt-12 grid gap-x-12 md:grid-cols-2">

            {details.features.map((feature, index) => (

              <div
                key={feature}
                className="flex items-center gap-5 border-b border-dark/20 py-6"
              >

                <span className="text-xs text-dark/50">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="font-heading text-3xl">
                  {feature}
                </h3>

              </div>

            ))}

          </div>

        </div>

        {/* Architecture */}

        <div className="border-b border-dark/20 py-20">

          <p className="text-xs tracking-[4px]">
            04 / SYSTEM ARCHITECTURE
          </p>

          <h2 className="mt-6 font-heading text-6xl md:text-8xl">
            Behind the scenes.
          </h2>

          <div className="mt-12 grid gap-5 rounded-xl bg-dark p-8 text-cream md:grid-cols-2 lg:grid-cols-4">

            {details.architecture.map((item, index) => (

              <div
                key={item}
                className="rounded-lg border border-cream/20 p-6"
              >

                <p className="text-xs text-sand">
                  COMPONENT {index + 1}
                </p>

                <h3 className="mt-4 font-heading text-3xl">
                  {item}
                </h3>

              </div>

            ))}

          </div>

        </div>

        {/* Technical Challenges */}

        <div className="py-20">

          <p className="text-xs tracking-[4px]">
            05 / TECHNICAL CHALLENGES
          </p>

          <h2 className="mt-6 font-heading text-6xl md:text-8xl">
            Lessons learned.
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-2">

            {details.challenges.map((challenge) => (

              <div
                key={challenge.title}
                className="border-t border-dark/20 pt-6"
              >

                <h3 className="font-heading text-4xl">
                  {challenge.title}
                </h3>

                <p className="mt-4 leading-relaxed text-dark/70">
                  {challenge.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Next Project */}

      <Link
        to={`/projects/${nextProject.slug}`}
        className="group block bg-dark px-[7%] py-20 text-cream"
      >

        <p className="text-xs tracking-[4px] text-sand">
          NEXT PROJECT
        </p>

        <div className="mt-6 flex items-center justify-between gap-6">

          <h2 className="font-heading text-6xl md:text-9xl">
            {nextProject.name}.
          </h2>

          <ArrowRight
            size={48}
            className="transition-transform duration-300 group-hover:translate-x-3"
          />

        </div>

      </Link>

    </div>
  );
}

export default ProjectDetails;
