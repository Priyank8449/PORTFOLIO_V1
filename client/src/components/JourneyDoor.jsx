
import { ArrowUpRight } from "lucide-react";

function JourneyDoor({ chapter, isOpen, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="journey-details"
      className="group w-full cursor-pointer text-center"
    >

      {/* Outer Door Frame */}

      <div className="journey-door-frame">

        {/* Interior Light */}

        <div
          className={`journey-door-interior ${
            isOpen ? "interior-open" : ""
          }`}
        >

          <div className="flex h-full flex-col items-center justify-center text-dark">

            <p className="text-[10px] tracking-[3px]">
              CHAPTER
            </p>

            <h3 className="mt-2 font-heading text-5xl md:text-6xl">
              {chapter.year}
            </h3>

            <ArrowUpRight
              size={24}
              className="mt-4"
            />

          </div>

        </div>

        {/* Left Door */}

        <div
          className={`journey-door journey-door-left ${
            isOpen ? "door-left-open" : ""
          }`}
        >

          <div className="door-panel door-panel-top" />

          <div className="door-panel door-panel-bottom" />

          <div className="door-handle door-handle-left" />

        </div>

        {/* Right Door */}

        <div
          className={`journey-door journey-door-right ${
            isOpen ? "door-right-open" : ""
          }`}
        >

          <div className="door-panel door-panel-top" />

          <div className="door-panel door-panel-bottom" />

          <div className="door-handle door-handle-right" />

        </div>

        {/* Year Label */}

        <div
          className={`journey-door-year ${
            isOpen ? "door-year-hidden" : ""
          }`}
        >
          {chapter.year}
        </div>

      </div>

      {/* Chapter Information */}

      <h3
        className={`mt-6 font-heading text-3xl transition-colors md:text-4xl ${
          isOpen ? "text-sand" : "text-cream"
        }`}
      >
        {chapter.title}
      </h3>

      <p className="mt-3 text-[10px] tracking-[2px] text-cream/50">

        {isOpen ? "CLOSE CHAPTER" : "OPEN CHAPTER"}

      </p>

    </button>
  );
}

export default JourneyDoor;
