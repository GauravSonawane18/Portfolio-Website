"use client";

// Experience
const experience = {
  icon: "/assets/resume/badge.svg",
  title: "My experience",
  description: "My experience in the industry",
  items: [
    {
      company: "WebKorps Services",
      position: "Java Development Intern",
      duration: "May 2024 - Jul 2024",
    },
    {
      company: "Techno Solutions",
      position: "Python Development Intern",
      duration: "Jan 2024 - Mar 2024",
    },
  ],
};

// About data
const about = {
  title: "About me",
  description: [
    "I’m a curious and driven individual who believes that the best ideas come from a mix of creativity, collaboration, and constant learning. With a strong foundation in problem-solving and attention to detail, I enjoy turning challenges into opportunities for growth. I value teamwork, clear communication, and bringing positive energy to every project I work on. Whether I'm building, designing, or brainstorming, I approach every task with passion, persistence, and a mindset focused on delivering real impact.",
  ],
  items: [
    {
      fieldName: "Nationality",
      fieldValue: "Indian",
    },
    {
      fieldName: "Freelance",
      fieldValue: "Available",
    },
  ],
};

// Education
const education = {
  icon: "/assets/resume/cap.svg",
  title: "My Education",
  description: "My Educational Background",
  items: [
    {
      institution: "Pimpri Chinchwad University",
      degree: "Master of Computer Applications",
      duration: "Aug 2024 - Jun 2026",
    },
    {
      institution: "MGM University, Sambhajinagar",
      degree: "Bachelor of Science (IT)",
      duration: "Aug 2021 - Jun 2024",
    },
  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { motion } from "framer-motion";
import { sectionWrap } from "@/utilities/container";

export default function AboutSection() {
  return (
    <section id="about" className="py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 0.3, duration: 0.4, ease: "easeIn" },
        }}
        className="w-full py-16"
      >
        <div className="container mx-auto">
          <Tabs
            defaultValue="about"
            className="flex flex-col xl:flex-row gap-[60px]"
          >
            <TabsList className="flex flex-col w-full lg:w-1/2 max-w-[380px] mx-auto xl:mx-0 gap-4">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="interest">Interest</TabsTrigger>
            </TabsList>

            {/* content */}
            <div className="w-full">
              {/* about */}
              <TabsContent value="about" className="w-full">
                <div className="flex flex-col text-center xl:text-left">
                  <h3 className="text-4xl font-bold py-0">{about.title}</h3>

                  <div className="overflow-visible">
                    <div className="soft3d-surface rounded-2xl p-6 my-6 max-w-[800px] mx-auto xl:mx-0">
                      <p className="text-white/75 leading-relaxed">
                        {about.description}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 lg:grid-cols-3 my-4 gap-6 lg:gap-6">
                      {about.items.map((item, index) => {
                        return (
                          <li
                            key={index}
                            className="soft3d-tile h-[104px] py-3 px-8 rounded-2xl flex flex-col justify-center items-center lg:items-start gap-1"
                          >
                            <span className="text-accent text-sm font-medium">
                              {item.fieldName}
                            </span>
                            <div className="flex items-center gap-3">
                              {/* dot */}
                              <span className="w-[8px] h-[8px] rounded-full bg-accent shadow-[0_0_10px_rgba(0,255,153,0.8)]"></span>
                              <h2 className="text-white text-xl max-w-[260px] text-center lg:text-left">
                                {item.fieldValue}
                              </h2>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              {/* experience */}
              <TabsContent value="experience" className="w-full">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{experience.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                    {experience.description}
                  </p>
                  <div className="overflow-visible">
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                      {experience.items.map((item, index) => {
                        return (
                          <li
                            key={index}
                            className="soft3d-tile h-[184px] py-6 px-8 rounded-2xl flex flex-col justify-center items-center lg:items-start gap-1"
                          >
                            <span className="text-accent font-medium">{item.duration}</span>
                            <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                              {item.position}
                            </h3>
                            <div className="flex items-center gap-3">
                              {/* dot */}
                              <span className="w-[6px] h-[6px] rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.8)]"></span>
                              <p className="text-white/65">{item.company}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              {/* education */}
              <TabsContent value="education" className="w-full">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{education.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                    {education.description}
                  </p>
                  <div className="overflow-visible">
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                      {education.items.map((item, index) => {
                        return (
                          <li
                            key={index}
                            className="soft3d-tile h-[184px] py-6 px-6 rounded-2xl flex flex-col justify-center items-center lg:items-start gap-1"
                          >
                            <span className="text-accent font-medium">{item.duration}</span>
                            <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                              {item.degree}
                            </h3>
                            <div className="flex items-center gap-3">
                              {/* dot */}
                              <span className="w-[6px] h-[6px] rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.8)]"></span>
                              <p className="text-white/65">
                                {item.institution}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              {/* interest */}
              <TabsContent value="interest" className="w-full">
                <div className="flex flex-col gap-6 text-center xl:text-left">
                  <h3 className="text-4xl font-bold">Interests</h3>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/80 max-w-[760px] mx-auto xl:mx-0">
                    <li className="soft3d-tile rounded-2xl p-4">• Exploring emerging technologies in AI & Web Development</li>
                    <li className="soft3d-tile rounded-2xl p-4">• Building side projects to learn new tools</li>
                    <li className="soft3d-tile rounded-2xl p-4">• Solving logical & algorithmic challenges</li>
                    <li className="soft3d-tile rounded-2xl p-4">• Learning system design & scalable architectures</li>
                    <li className="soft3d-tile rounded-2xl p-4">• Swimming – discipline, Stability endurance </li>
                    <li className="soft3d-tile rounded-2xl p-4">• Badminton & Table Tennis – agility and strategic thinking</li>
                  </ul>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </motion.div>
    </section>
  );
}
