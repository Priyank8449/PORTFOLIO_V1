
import { useState, useEffect, useRef } from "react";

import {
  Award,
  ArrowUpRight,
  Briefcase,
  Trophy,
  Code2,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import achievements from "../data/achievements";

import CertificateModal from "../components/CertificateModal";

gsap.registerPlugin(ScrollTrigger);

function Achievements() {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selectedAchievement, setSelectedAchievement] =
    useState(null);

  const sectionRef = useRef(null);

  const categories = [
    "All",
    "Internships",
    "Certifications",
    "Technical",
    "Sports",
  ];

  const categoryIcons = {
    Internships: Briefcase,
    Certifications: Award,
    Technical: Code2,
    Sports: Trophy,
  };

  // Filter achievements

  const filteredAchievements =
    activeCategory === "All"
      ? achievements
      : achievements.filter(
          (item) => item.category === activeCategory
        );

  // Scroll animation

  useEffect(() => {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".achievement-heading",
        {
          opacity: 0,
          y: 50,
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
      id="achievements"
      data-section
      data-theme="light"
      className="min-h-screen bg-cream px-[7%] py-28 text-dark"
    >

      <div className="mx-auto max-w-[1600px]">

        {/* Section Header */}

        <div className="flex items-center justify-between gap-4 border-b border-dark/20 pb-6">

          <p className="text-xs tracking-[3px]">
            07 / MILESTONES & RECOGNITION
          </p>

          <p className="text-xs tracking-[2px] text-dark/50">
            BEYOND DEVELOPMENT
          </p>

        </div>

        {/* Heading */}

        <div className="py-16">

          <h2 className="achievement-heading font-heading text-7xl leading-[0.85] md:text-9xl lg:text-[140px]">

            Earned through

            <span className="block italic text-[#8b7459]">
              effort.
            </span>

          </h2>

          <p className="achievement-heading mt-8 max-w-xl leading-relaxed text-dark/65">

            Milestones that reflect my commitment
            to learning, development and personal growth.

          </p>

        </div>

        {/* Category Filters */}

        <div className="mb-12 flex flex-wrap gap-3">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`cursor-pointer rounded-full border px-6 py-3 text-xs transition duration-300 ${
                activeCategory === category
                  ? "border-dark bg-dark text-cream"
                  : "border-dark/25 hover:border-dark"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Achievement Cards */}

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredAchievements.map((item) => {

              const Icon =
                categoryIcons[item.category] || Award;

              return (

                <motion.button
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() =>
                    setSelectedAchievement(item)
                  }
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-dark/20 p-4 text-left transition-colors hover:bg-dark hover:text-cream"
                >

                  {/* Certificate Preview */}

                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-[#ded3bf]">

                    {item.image ? (

                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />

                    ) : (

                      <div className="flex flex-col items-center gap-5 text-[#8b7459]">

                        <Icon
                          size={65}
                          strokeWidth={1}
                        />

                        <p className="text-[10px] tracking-[3px]">
                          {item.category.toUpperCase()}
                        </p>

                      </div>

                    )}

                  </div>

                  {/* Card Information */}

                  <div className="flex flex-1 flex-col p-4">

                    <div className="flex justify-between gap-4">

                      <p className="text-[10px] tracking-[2px] opacity-50">
                        {item.category.toUpperCase()}
                      </p>

                      <p className="text-xs opacity-50">
                        {item.year}
                      </p>

                    </div>

                    <h3 className="mt-5 font-heading text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed opacity-60">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-8">

                      <div className="flex items-center justify-between border-t border-current/15 pt-5">

                        <p className="text-xs">
                          {item.image
                            ? "View Certificate"
                            : "Explore Achievement"}
                        </p>

                        <ArrowUpRight
                          size={20}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />

                      </div>

                    </div>

                  </div>

                </motion.button>

              );

            })}

          </AnimatePresence>

        </motion.div>

        {/* Empty Category */}

        {filteredAchievements.length === 0 && (

          <div className="rounded-xl border border-dark/15 py-20 text-center">

            <Award
              size={45}
              strokeWidth={1}
              className="mx-auto text-sand"
            />

            <p className="mt-5 font-heading text-3xl">
              More milestones to come.
            </p>

          </div>

        )}

        {/* Certificate Modal */}

        {selectedAchievement && (

          <CertificateModal
            achievement={selectedAchievement}
            onClose={() =>
              setSelectedAchievement(null)
            }
          />

        )}

      </div>

    </div>

  );
}

export default Achievements;
