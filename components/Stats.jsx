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
    <section className="pt-8 pb-12 xl:pt-8 xl:pb-0">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 max-w-[85vw] mx-auto xl:max-w-none">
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
                  className="font-digital tracking-wider tabular-nums text-4xl xl:text-5xl font-extrabold text-white drop-shadow-[0_4px_14px_rgba(0,255,153,0.2)]"
                />
                <p
                  className={`${
                    item.text.length < 15 ? "max-w-[115px]" : "max-w-[165px]"
                  } font-digital font-medium tracking-wide leading-snug text-white/80 text-xs sm:text-sm`}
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
