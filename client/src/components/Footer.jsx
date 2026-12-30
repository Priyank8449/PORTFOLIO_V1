
import { useEffect, useRef } from "react";

import {
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Footer() {

  const footerRef = useRef(null);

  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Journey", id: "journey" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "",
    },
    {
      name: "LinkedIn",
      url: "",
    },
    {
      name: "LeetCode",
      url: "",
    },
    {
      name: "Email",
      url: "",
    },
  ];

  // Smooth scrolling

  const scrollToSection = (id) => {

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

  };

  // Footer animation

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
        ".footer-reveal",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".footer-name",
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 1.5,
          stagger: 0.15,
          ease: "power4.out",

          scrollTrigger: {
            trigger: ".footer-name-container",
            start: "top 90%",
          },
        }
      );

    }, footerRef);

    return () => ctx.revert();

  }, []);

  return (

    <footer
      ref={footerRef}
      className="overflow-hidden bg-dark px-[7%] pb-8 pt-16 text-cream"
    >

      <div className="mx-auto max-w-[1600px]">

        {/* Top Bar */}

        <div className="footer-reveal flex items-center justify-between gap-5 border-y border-cream/15 py-8">

          <p className="text-[10px] tracking-[3px] text-sand md:text-xs">

            DESIGNED WITH PURPOSE.

          </p>

          <button
            onClick={() => scrollToSection("home")}
            className="group flex cursor-pointer items-center gap-4"
          >

            <span className="hidden text-xs tracking-wider sm:block">

              BACK TO TOP

            </span>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 transition duration-300 group-hover:bg-cream group-hover:text-dark">

              <ArrowUp
                size={22}
                className="transition-transform group-hover:-translate-y-1"
              />

            </div>

          </button>

        </div>

        {/* Footer Links */}

        <div className="footer-reveal grid grid-cols-2 gap-12 py-16 md:grid-cols-4">

          {/* Introduction */}

          <div className="col-span-2 md:col-span-1">

            <h3 className="font-heading text-5xl italic">

              P.

            </h3>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/50">

              Full Stack Developer passionate about
              building meaningful digital experiences.

            </p>

          </div>

          {/* Navigation */}

          <div>

            <p className="mb-6 text-[10px] tracking-[3px] text-sand">

              NAVIGATION

            </p>

            <div className="flex flex-col items-start gap-4">

              {navigation.map((item) => (

                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="cursor-pointer text-sm text-cream/65 transition hover:translate-x-1 hover:text-cream"
                >

                  {item.name}

                </button>

              ))}

            </div>

          </div>

          {/* Social Links */}

          <div>

            <p className="mb-6 text-[10px] tracking-[3px] text-sand">

              ELSEWHERE

            </p>

            <div className="flex flex-col items-start gap-4">

              {socialLinks
                .filter((item) => item.url)
                .map((item) => (

                  <a
                    key={item.name}
                    href={item.url}
                    target={
                      item.url.startsWith("mailto:")
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-sm text-cream/65 transition hover:text-cream"
                  >

                    {item.name}

                    <ArrowUpRight
                      size={14}
                      className="text-sand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </a>

                ))}

            </div>

          </div>

          {/* Location */}

          <div>

            <p className="mb-6 text-[10px] tracking-[3px] text-sand">

              LOCATION

            </p>

            <p className="text-sm text-cream/65">

              Dehradun, India

            </p>

            <div className="mt-6 flex items-center gap-3">

              <div className="h-2 w-2 animate-pulse rounded-full bg-sand" />

              <p className="text-xs text-sand">

                Open to opportunities

              </p>

            </div>

            <a
              href="/resume.pdf"
              download
              className="mt-6 inline-flex items-center gap-2 border-b border-cream/25 pb-2 text-xs transition hover:border-sand hover:text-sand"
            >

              Download Resume

              <ArrowUpRight size={14} />

            </a>

          </div>

        </div>

        {/* Cinematic Name */}

        <div className="footer-name-container py-10 text-center md:py-16">

          <div className="overflow-hidden">

            <h2 className="footer-name font-heading text-[21vw] leading-[0.8] tracking-[-0.06em] md:text-[min(20vw,300px)]">

              PRIYANK.

            </h2>

          </div>

          <div className="mt-4 overflow-hidden">

            <h2 className="footer-name font-heading text-[12vw] italic leading-[0.9] tracking-[-0.04em] text-sand md:text-[min(12vw,180px)]">

              CHAUDHARY

            </h2>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-cream/15 pt-8 text-center md:flex-row">

          <p className="text-[10px] tracking-[2px] text-cream/40">

            © {currentYear} PRIYANK CHAUDHARY

          </p>

          <p className="text-[10px] tracking-[2px] text-cream/40">

            ALL RIGHTS RESERVED.

          </p>

          <p className="text-[10px] tracking-[2px] text-sand">

            BUILT FROM SCRATCH.

          </p>

        </div>

      </div>

    </footer>

  );

}

export default Footer;
