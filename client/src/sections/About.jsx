
import { useEffect, useRef } from "react";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".about-image",
        {
          opacity: 0,
          y: 80,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        ".about-reveal",
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 70%",
          },
        }
      );

    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={aboutRef}
      id="about"
      data-section
      data-theme="dark"
      className="min-h-screen bg-dark px-[7%] py-28 text-cream"
    >

      {/* Section Header */}

      <div className="mx-auto max-w-[1600px]">

        <div className="flex items-center justify-between border-b border-cream/15 pb-6">

          <p className="text-xs tracking-[4px] text-sand">
            01 / ABOUT ME
          </p>

          <p className="hidden text-[10px] tracking-[3px] text-cream/50 md:block">
            THE PERSON BEHIND THE CODE
          </p>

        </div>

        {/* Main Layout */}

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-[0.85fr_1fr] lg:gap-24">

          {/* Portrait */}

          <div className="about-image">

            <div className="mx-auto max-w-[460px]">

              <div className="rounded-t-[250px] border border-sand/50 p-3">

                <div className="relative h-[450px] overflow-hidden rounded-t-[240px] bg-[#35312b] md:h-[550px]">

                  <div className="absolute inset-0 bg-linear-to-br from-[#80715d] to-[#252525]" />

                  <img
                    src="/images/portrait.png"
                    alt="Priyank Chaudhary"
                    className="relative h-full w-full object-cover object-top"
                  />

                </div>

              </div>

              <div className="mt-5 flex justify-between text-[10px] tracking-[3px] text-cream/50">

                <p>PRIYANK CHAUDHARY</p>

                <p>DEVELOPER</p>

              </div>

            </div>

          </div>

          {/* About Content */}

          <div>

            <p className="about-reveal text-[11px] tracking-[4px] text-sand">
              CURIOUS MIND. CREATIVE DEVELOPER.
            </p>

            <h2 className="about-reveal mt-6 font-heading text-7xl leading-[0.9] md:text-8xl lg:text-[110px]">

              Beyond

              <span className="block">
                the code.
              </span>

            </h2>

            <h3 className="about-reveal mt-5 font-heading text-3xl italic text-sand md:text-4xl">
              Driven by curiosity.
            </h3>

            <div className="about-reveal mt-8 space-y-5 text-sm leading-[1.9] text-cream/65 md:text-base">

              <p>
                I'm Priyank Chaudhary, a Computer Science
                undergraduate at UPES, Dehradun, specializing
                in Full Stack Development and Artificial
                Intelligence.
              </p>

              <p>
                I enjoy building scalable web applications,
                exploring emerging technologies and solving
                real-world problems through thoughtful
                engineering.
              </p>

              <p>
                Beyond development, I actively practice Data
                Structures and Algorithms and continuously
                challenge myself to become a better
                problem solver.
              </p>

            </div>

            {/* Education */}

            <div className="about-reveal mt-8 border-y border-cream/15 py-6">

              <div className="flex items-start gap-4">

                <GraduationCap
                  size={26}
                  className="mt-1 text-sand"
                />

                <div>

                  <p className="text-[10px] tracking-[3px] text-sand">
                    EDUCATION
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    B.Tech — Computer Science
                  </h3>

                  <p className="mt-1 text-sm text-cream/60">
                    UPES, Dehradun · 2024–2028
                  </p>

                  <p className="mt-2 text-xs text-cream/50">
                    Full Stack Development + AI
                  </p>

                </div>

              </div>

            </div>

            {/* Location and Button */}

            <div className="about-reveal mt-8 flex flex-wrap items-center gap-6">

              <a
                href="#journey"
                className="flex items-center gap-3 rounded-full border border-sand px-7 py-4 text-sm transition-all duration-300 hover:bg-cream hover:text-dark"
              >
                My Journey
                <ArrowUpRight size={18} />
              </a>

              <div className="flex items-center gap-2 text-xs text-cream/50">

                <MapPin size={16} />

                Dehradun, India

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;
