
import { useState, useEffect, useRef } from "react";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Code2,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import projects from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);

    const sectionRef = useRef(null);

    const project = projects[activeIndex];

    const nextProject = () => {
        setActiveIndex(
            (prev) => (prev + 1) % projects.length
        );
    };

    const previousProject = () => {
        setActiveIndex(
            (prev) =>
                (prev - 1 + projects.length) % projects.length
        );
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".project-heading",
                {
                    opacity: 0,
                    y: 60,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={sectionRef}
            id="projects"
            data-section
            data-theme="dark"
            className="min-h-screen bg-dark px-[7%] py-28 text-cream"
        >

            <div className="mx-auto max-w-[1600px]">

                {/* Section Header */}

                <div className="flex items-center justify-between border-b border-cream/15 pb-6">

                    <p className="text-xs tracking-[4px] text-sand">
                        03 / SELECTED WORK
                    </p>

                    <p className="text-xs tracking-[3px] text-cream/50">
                        2025 — 2026
                    </p>

                </div>

                {/* Main Heading */}

                <div className="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

                    <h2 className="project-heading font-heading text-7xl leading-none md:text-9xl lg:text-[130px]">

                        Selected <span className="italic">work.</span>

                    </h2>

                    <p className="project-heading max-w-[320px] text-sm leading-relaxed text-cream/60">
                        A collection of projects that reflect my
                        curiosity, technical skills and passion
                        for building meaningful digital experiences.
                    </p>

                </div>

                {/* Featured Project */}

                <div className="mt-16">

                    {/* Project Screenshot */}

                    <div className="relative overflow-hidden rounded-xl border border-cream/10 bg-charcoal">

                        <AnimatePresence mode="wait">

                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, scale: 1.04 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.45 }}
                            >

                                <img
                                    src={project.image}
                                    alt={project.name}
                                    loading="lazy"
                                    className="aspect-video w-full object-cover object-top"
                                />

                            </motion.div>

                        </AnimatePresence>

                        {/* Featured Badge */}

                        <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-5 py-2 text-[10px] tracking-[2px] text-white backdrop-blur-md">

                            FEATURED PROJECT

                        </div>

                    </div>

                    {/* Navigation Controls */}

                    <div className="mt-6 flex items-center justify-between">

                        <p className="font-heading text-2xl text-sand">
                            {String(activeIndex + 1).padStart(2, "0")}
                            {" / "}
                            {String(projects.length).padStart(2, "0")}
                        </p>

                        <div className="flex gap-3">

                            <button
                                onClick={previousProject}
                                aria-label="Previous project"
                                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cream/30 transition hover:bg-cream hover:text-dark"
                            >
                                <ArrowLeft size={21} />
                            </button>

                            <button
                                onClick={nextProject}
                                aria-label="Next project"
                                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cream/30 transition hover:bg-cream hover:text-dark"
                            >
                                <ArrowRight size={21} />
                            </button>

                        </div>

                    </div>

                    {/* Project Information */}

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.35 }}
                            className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.8fr]"
                        >

                            <div>

                                <p className="text-[10px] tracking-[4px] text-sand">
                                    {project.category}
                                </p>

                                <h3 className="mt-4 font-heading text-6xl md:text-8xl">
                                    {project.name}.
                                </h3>

                                <div className="mt-6 flex flex-wrap gap-3">

                                    {project.technologies.map((tech) => (

                                        <div
                                            key={tech}
                                            className="rounded-full border border-cream/20 px-4 py-2 text-xs text-cream/80"
                                        >
                                            {tech}
                                        </div>

                                    ))}

                                </div>

                            </div>

                            <div>

                                <p className="text-sm leading-[1.9] text-cream/65 md:text-base">
                                    {project.description}
                                </p>

                                {/* Project Links */}



                                <div className="mt-8 flex flex-wrap gap-4">
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        className="flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-semibold text-dark transition hover:bg-sand"
                                    >
                                        View Case Study
                                        <ArrowUpRight size={18} />
                                    </Link>

                                    {project.liveUrl && (

                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-semibold text-dark transition hover:bg-sand"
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
                                            className="flex items-center gap-3 rounded-full border border-cream/30 px-7 py-4 text-sm transition hover:bg-cream hover:text-dark"
                                        >
                                            <Code2 size={18} />
                                            Source Code
                                        </a>

                                    )}

                                </div>

                            </div>

                        </motion.div>

                    </AnimatePresence>

                </div>

                {/* All Projects List */}

                <div className="mt-20 border-t border-cream/20">

                    {projects.map((item, index) => (

                        <button
                            key={item.id}
                            onClick={() => setActiveIndex(index)}
                            className={`group flex w-full cursor-pointer items-center justify-between gap-6 border-b border-cream/20 px-3 py-8 text-left transition-all duration-300 hover:bg-cream/5 md:px-5 ${activeIndex === index
                                ? "text-cream"
                                : "text-cream/40"
                                }`}
                        >

                            <div className="flex items-center gap-6 md:gap-12">

                                <span className="text-xs text-sand">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div>

                                    <h3 className="font-heading text-3xl md:text-5xl">
                                        {item.name}
                                    </h3>

                                    <p className="mt-2 hidden text-[10px] tracking-[2px] md:block">
                                        {item.category}
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-8">

                                <span className="hidden text-xs md:block">
                                    {item.year}
                                </span>

                                <ArrowUpRight
                                    size={28}
                                    strokeWidth={1.3}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />

                            </div>

                        </button>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default Projects;
