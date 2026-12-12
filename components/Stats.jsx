"use client";

import CountUp from "react-countup";

const stats = [
  {
    num: 3,
    text: "Years of experience",
    suffix: "+",
  },
  {
    num: 10,
    text: "Projects completed",
    suffix: "+",
  },
  {
    num: 20,
    text: "Technologies mastered",
    suffix: "+",
  },
  {
    num: 5,
    text: "Projects Deployed",
  },
];

const Stats = () => {
  return (
    <section className="pt-4 pb-8 sm:pt-8 sm:pb-12 xl:pt-8 xl:pb-0">
      <div className="container mx-auto">
        {/* Mobile: Single tile with horizontally running stats */}
        <div className="sm:hidden max-w-[90vw] mx-auto soft3d-surface rounded-2xl py-2 overflow-hidden">
          <div className="flex w-max animate-stats-marquee items-center">
            {[...stats, ...stats].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 px-5 shrink-0"
              >
                <span className="font-ds-digital tracking-wider tabular-nums text-3xl leading-none text-white drop-shadow-[0_4px_14px_rgba(0,255,153,0.2)]">
                  {item.num}
                  {item.suffix ?? ""}
                </span>
                <span className="font-ds-digital tracking-wide text-white/80 text-lg leading-none whitespace-nowrap">
                  {item.text}
                </span>
                <span className="ml-3 w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: 4-tile grid */}
        <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 max-w-[85vw] mx-auto xl:max-w-none">
          {stats.map((item, index) => {
            return (
              <div
                className="soft3d-surface rounded-2xl px-5 py-4 flex gap-4 items-center justify-center xl:justify-start transition-transform duration-300 hover:-translate-y-1"
                key={index}
              >
                <CountUp
                  end={item.num}
                  duration={5}
                  delay={2}
                  suffix={item.suffix ?? ""}
                  className="font-ds-digital tracking-wider tabular-nums text-4xl xl:text-5xl text-white drop-shadow-[0_4px_14px_rgba(0,255,153,0.2)]"
                />
                <p
                  className={`${
                    item.text.length < 15 ? "max-w-[115px]" : "max-w-[165px]"
                  } font-ds-digital tracking-wide leading-snug text-white/80 text-base sm:text-lg`}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
