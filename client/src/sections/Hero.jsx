
import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import gsap from "gsap";

function Hero({ loading }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-portrait",
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1.5,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [loading]);

  return (
    <div
      ref={heroRef}
      id="home"
      data-section
      data-theme="light"
      className="relative min-h-screen overflow-hidden bg-cream text-dark"
    >

      {/* Architectural Background */}

      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-linear-to-r from-cream/40 to-transparent" />
      </div>

      {/* Portrait */}

      <div className="hero-portrait absolute bottom-0 right-0 hidden h-[87%] w-[53%] lg:block">

        <img
          src="/images/portrait.png"
          alt="Priyank Chaudhary"
          className="h-full w-full object-contain object-bottom"
        />

      </div>

      {/* Hero Content */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1800px] flex-col justify-center px-[7%] pb-28 pt-28">

        <div className="w-full lg:w-[56%]">

          {/* Subtitle */}

          <p className="hero-reveal mb-7 text-[11px] font-bold uppercase tracking-[4px] md:text-sm">
            Full Stack Developer × AI Enthusiast
          </p>

          {/* Main Heading */}

          <div className="hero-reveal relative">

            <div className="absolute -left-8 top-3 hidden h-[85%] w-px bg-dark/60 lg:block" />

            <h1 className="font-heading text-[13vw] font-semibold leading-[0.88] tracking-[-0.045em] md:text-[11vw] lg:text-[7.3vw]">

              PRIYANK

              <span className="block">
                CHAUDHARY.
              </span>

            </h1>

          </div>

          {/* Description */}

          <p className="hero-reveal mt-7 max-w-[540px] text-base leading-relaxed md:text-xl">
            Building scalable web applications and AI-powered
            solutions that solve real-world problems.
          </p>

          {/* Action Buttons */}

          <div className="hero-reveal mt-8 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="flex items-center gap-3 rounded-full bg-dark px-8 py-4 text-sm font-medium text-cream transition-all duration-300 hover:bg-charcoal"
            >
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            

          </div>

          {/* Statistics */}

          <div className="hero-reveal mt-12 flex items-center gap-6 md:gap-10">

            <div>
              <h2 className="font-heading text-4xl font-bold">
                270+
              </h2>
              <p className="mt-1 text-xs md:text-sm">
                DSA Problems
              </p>
            </div>

            <div className="h-12 w-px bg-dark/40" />

            {/* <div>
              <h2 className="font-heading text-4xl font-bold">
                7.8
              </h2>
              <p className="mt-1 text-xs md:text-sm">
                CGPA
              </p>
            </div> */}

            {/* <div className="h-12 w-px bg-dark/40" /> */}

            <div>
              <h2 className="font-heading text-4xl font-bold">
                0
              </h2>
              <p className="mt-1 text-xs md:text-sm">
                Backlogs
              </p>
            </div>

          </div>

          {/* Mobile Portrait */}

          <div className="mt-10 lg:hidden">
            <img
              src="/images/portrait.png"
              alt="Priyank Chaudhary"
              className="mx-auto max-h-[420px] w-full object-contain"
            />
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}

      <a
        href="#about"
        className="hero-reveal absolute bottom-10 left-[7%] z-20 flex items-center gap-4"
      >
        <span className="text-[10px] font-semibold tracking-[4px] md:text-xs">
          SCROLL TO EXPLORE
        </span>

        <ArrowDown size={23} />
      </a>

    </div>
  );
}

export default Hero;
