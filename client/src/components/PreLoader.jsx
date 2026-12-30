
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  const containerRef = useRef(null);
  const nameRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const counter = { value: 0 };

    const timeline = gsap.timeline({
      onComplete: onComplete,
    });

    // Name reveal animation
    timeline.fromTo(
      nameRef.current,
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    // Percentage counter
    timeline.to(
      counter,
      {
        value: 100,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
          setProgress(Math.floor(counter.value));
        },
      },
      "-=0.4"
    );

    // Progress bar
    timeline.fromTo(
      progressRef.current,
      {
        width: "0%",
      },
      {
        width: "100%",
        duration: 1.8,
        ease: "power2.inOut",
      },
      "<"
    );

    // Curtain transition
    timeline.to(containerRef.current, {
      yPercent: -100,
      duration: 1,
      delay: 0.2,
      ease: "power4.inOut",
    });

    return () => {
      timeline.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-dark text-cream"
    >
      {/* Top left branding */}

      <div className="absolute left-6 top-6 md:left-12 md:top-10">
        <p className="text-xs tracking-[4px]">
          PC / PORTFOLIO
        </p>
      </div>

      {/* Center content */}

      <div className="flex h-full flex-col items-center justify-center px-6">

        <div className="overflow-hidden">
          <h1
            ref={nameRef}
            className="font-heading text-4xl md:text-7xl lg:text-8xl"
          >
            Priyank Chaudhary.
          </h1>
        </div>

        <div className="mt-8 h-px w-[70%] max-w-xl bg-white/15">

          <div
            ref={progressRef}
            className="h-full w-0 bg-cream"
          />

        </div>

      </div>

      {/* Bottom left */}

      <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12">

        <p className="text-[10px] tracking-[3px] text-cream/60">
          LOADING EXPERIENCE
        </p>

      </div>

      {/* Percentage counter */}

      <div className="absolute bottom-4 right-6 md:right-12">

        <h2 className="font-heading text-6xl tabular-nums md:text-[120px]">
          {String(progress).padStart(2, "0")}%
        </h2>

      </div>

    </div>
  );
}

export default Preloader;
