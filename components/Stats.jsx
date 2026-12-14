"use client";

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
    <section className="pt-4 pb-6 sm:pt-8 md:pb-10 xl:pt-8 xl:pb-14">
      <div className="container mx-auto">
        {/* Single tile with horizontally running stats across all screen sizes */}
        <div className="max-w-[90vw] sm:max-w-none mx-auto soft3d-surface rounded-2xl py-2 sm:py-3 overflow-hidden">
          <div className="flex w-max animate-stats-marquee items-center">
            {[...stats, ...stats].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 sm:gap-3.5 px-5 sm:px-8 shrink-0"
              >
                <span className="font-ds-digital tracking-wider tabular-nums text-3xl sm:text-4xl leading-none text-white drop-shadow-[0_4px_14px_rgba(0,255,153,0.2)]">
                  {item.num}
                  {item.suffix ?? ""}
                </span>
                <span className="font-ds-digital tracking-wide text-white/80 text-lg sm:text-xl leading-none whitespace-nowrap">
                  {item.text}
                </span>
                <span className="ml-3 sm:ml-5 w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
