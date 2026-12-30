
import { useEffect, useRef } from "react";
import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Skills() {
  const skillsRef = useRef(null);

  const skills = [
    {
      id: "01",
      title: "Programming",
      icon: Code2,
      technologies: [
        "Java",
        "JavaScript",
        "TypeScript",
        "Python",
        "C",
      ],
    },
    {
      id: "02",
      title: "Frontend Development",
      icon: LayoutTemplate,
      technologies: [
        "React",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "GSAP",
        "Framer Motion",
      ],
    },
    {
      id: "03",
      title: "Backend Development",
      icon: Server,
      technologies: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT",
        "Mongoose",
        "Nodemailer",
      ],
    },
    {
      id: "04",
      title: "Database & Cloud",
      icon: Database,
      technologies: [
        "MongoDB",
        "MySQL",
        "Firebase",
        "MongoDB Atlas",
      ],
    },
    {
      id: "05",
      title: "AI & Developer Tools",
      icon: Cpu,
      technologies: [
        "Gemini AI",
        "Git",
        "GitHub",
        "VS Code",
        "Vercel",
        "Render",
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".skills-heading",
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
            trigger: skillsRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.utils.toArray(".skill-row").forEach((row) => {
        gsap.fromTo(
          row,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 90%",
            },
          }
        );
      });

    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={skillsRef}
      id="skills"
      data-section
      data-theme="light"
      className="min-h-screen bg-cream px-[7%] py-28 text-dark"
    >

      <div className="mx-auto max-w-[1600px]">

        {/* Section Header */}

        <div className="flex items-center justify-between border-b border-dark/20 pb-6">

          <p className="text-xs tracking-[4px]">
            02 / TECHNICAL EXPERTISE
          </p>

          <p className="hidden text-[10px] tracking-[3px] text-dark/50 md:block">
            MY DIGITAL TOOLKIT
          </p>

        </div>

        {/* Main Heading */}

        <div className="mt-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <h2 className="skills-heading font-heading text-7xl leading-[0.85] md:text-9xl lg:text-[140px]">

            Tools of

            <span className="block italic">
              my craft.
            </span>

          </h2>

          <p className="skills-heading max-w-[330px] text-sm leading-relaxed text-dark/65 md:text-base">
            A constantly evolving toolkit for building
            scalable applications, solving complex
            problems and creating meaningful digital
            experiences.
          </p>

        </div>

        {/* Skills List */}

        <div className="mt-20 border-t border-dark/20">

          {skills.map((skill) => {

            const Icon = skill.icon;

            return (
              <div
                key={skill.id}
                className="skill-row group grid items-center gap-6 border-b border-dark/20 px-3 py-10 transition-colors duration-500 hover:bg-dark/5 lg:grid-cols-[70px_1fr_1.5fr_40px] lg:px-5"
              >

                {/* Number */}

                <p className="font-heading text-2xl text-dark/40">
                  {skill.id}
                </p>

                {/* Category */}

                <div className="flex items-center gap-5">

                  <Icon
                    size={30}
                    strokeWidth={1.3}
                  />

                  <h3 className="font-heading text-3xl font-semibold md:text-4xl">
                    {skill.title}
                  </h3>

                </div>

                {/* Technologies */}

                <div className="flex flex-wrap gap-3">

                  {skill.technologies.map((technology) => (

                    <div
                      key={technology}
                      className="rounded-full border border-dark/25 px-5 py-2.5 text-xs font-medium transition-all duration-300 hover:border-dark hover:bg-dark hover:text-cream md:text-sm"
                    >
                      {technology}
                    </div>

                  ))}

                </div>

                {/* Decorative Arrow */}

                <ArrowUpRight
                  size={25}
                  strokeWidth={1.2}
                  aria-hidden="true"
                  className="hidden text-dark/40 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:block"
                />

              </div>
            );
          })}

        </div>

        {/* Bottom Text */}

        <div className="mt-10 flex items-center gap-3">

          <div className="h-2 w-2 animate-pulse rounded-full bg-dark" />

          <p className="text-[10px] tracking-[3px] text-dark/60">
            ALWAYS LEARNING. ALWAYS BUILDING.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Skills;
