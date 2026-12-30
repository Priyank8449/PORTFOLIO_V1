
import { useState, useEffect, useRef } from "react";

import { ArrowUpRight, X } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import JourneyDoor from "../components/JourneyDoor";
import journey from "../data/journey";

import "../styles/journey.css";

gsap.registerPlugin(ScrollTrigger);

function Journey() {
  const [activeChapter, setActiveChapter] = useState(null);

  const journeyRef = useRef(null);

  const reduceMotion = useReducedMotion();

  const selectedChapter = journey.find(
    (chapter) => chapter.id === activeChapter
  );

  const handleDoorClick = (id) => {
    setActiveChapter((prev) =>
      prev === id ? null : id
    );
  };

  useEffect(() => {
    if (reduceMotion) return;

    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".journey-heading",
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
            trigger: journeyRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        ".journey-door-wrapper",
        {
          opacity: 0,
          y: 70,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".journey-gallery",
            start: "top 85%",
          },
        }
      );

    }, journeyRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div
      ref={journeyRef}
      id="journey"
      data-section
      data-theme="dark"
      className="relative min-h-screen overflow-hidden bg-dark px-[7%] py-28 text-cream"
    >

      {/* Ambient Background */}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#302820_0%,#111111_70%)]" />

      <div className="relative mx-auto max-w-[1600px]">

        {/* Section Header */}

        <div className="flex items-center justify-between border-b border-cream/15 pb-6">

          <p className="text-xs tracking-[4px] text-sand">
            04 / MY JOURNEY
          </p>

          <p className="text-xs tracking-[3px] text-cream/50">
            2024 — BEYOND
          </p>

        </div>

        {/* Heading */}

        <div className="mt-16 text-center">

          <p className="journey-heading text-[10px] tracking-[4px] text-sand">
            THE CHAPTERS THAT SHAPED ME
          </p>

          <h2 className="journey-heading mt-7 font-heading text-7xl leading-[0.85] md:text-9xl lg:text-[140px]">

            Every door,

            <span className="block italic text-sand">
              a story.
            </span>

          </h2>

          <p className="journey-heading mx-auto mt-8 max-w-lg text-sm leading-relaxed text-cream/60 md:text-base">
            Four chapters. Countless lessons.
            One evolving journey.
          </p>

        </div>

        {/* Door Gallery */}

        <div className="journey-gallery mt-20 grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10 lg:grid-cols-4 lg:gap-x-12">

          {journey.map((chapter) => (

            <div
              key={chapter.id}
              className="journey-door-wrapper"
            >

              <JourneyDoor
                chapter={chapter}
                isOpen={activeChapter === chapter.id}
                onClick={() =>
                  handleDoorClick(chapter.id)
                }
              />

            </div>

          ))}

        </div>

        {/* Instruction */}

        <p className="mt-12 text-center text-[10px] tracking-[3px] text-cream/40">
          SELECT A DOOR TO DISCOVER MY JOURNEY
        </p>

        {/* Chapter Details */}

        <div id="journey-details" aria-live="polite">

          <AnimatePresence mode="wait">

            {selectedChapter && (

              <motion.div
                key={selectedChapter.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 35,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -20,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                }}
                className="mt-14 rounded-xl border border-sand/20 bg-charcoal p-7 md:p-12"
              >

                {/* Chapter Header */}

                <div className="flex items-center justify-between">

                  <p className="text-xs tracking-[3px] text-sand">
                    CHAPTER 0{selectedChapter.id}
                    {" / "}
                    {selectedChapter.year}
                  </p>

                  <button
                    onClick={() => setActiveChapter(null)}
                    aria-label="Close chapter"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-cream/20 transition hover:bg-cream hover:text-dark"
                  >
                    <X size={20} />
                  </button>

                </div>

                <div className="mt-10 grid gap-12 lg:grid-cols-2">

                  {/* Description */}

                  <div>

                    <h3 className="font-heading text-6xl md:text-8xl">
                      {selectedChapter.title}.
                    </h3>

                    <p className="mt-4 font-heading text-3xl italic text-sand">
                      {selectedChapter.subtitle}
                    </p>

                    <p className="mt-7 leading-relaxed text-cream/65">
                      {selectedChapter.description}
                    </p>

                    {/* Technologies */}

                    <div className="mt-8 flex flex-wrap gap-3">

                      {selectedChapter.technologies.map(
                        (technology) => (

                          <div
                            key={technology}
                            className="rounded-full border border-cream/20 px-4 py-2 text-xs"
                          >
                            {technology}
                          </div>

                        )
                      )}

                    </div>

                  </div>

                  {/* Milestones */}

                  <div>

                    <p className="mb-5 text-xs tracking-[3px] text-sand">

                      {selectedChapter.year === "2027"
                        ? "FUTURE GOALS"
                        : "KEY MILESTONES"}

                    </p>

                    {selectedChapter.milestones.map(
                      (milestone) => (

                        <div
                          key={milestone}
                          className="flex items-center gap-4 border-b border-cream/15 py-5"
                        >

                          <ArrowUpRight
                            size={18}
                            className="shrink-0 text-sand"
                          />

                          <p className="text-sm leading-relaxed text-cream/80">
                            {milestone}
                          </p>

                        </div>

                      )
                    )}

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}

export default Journey;
