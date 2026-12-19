import React from "react";
import { Sparkle } from "./ui/Sparkle";
import { skillGroups } from "@/data";
import Reveal from "./ui/Reveal";

const About = () => (
  <section id="about" className="py-20 w-full space-y-10">
    <Reveal>
      <h3 className="mb-10">
        About{" "}
        <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
          me.
        </span>
      </h3>
    </Reveal>
    <div className="sm:flex grid-cols-[2fr_1fr] gap-6 space-y-5 sm:space-y-0">
      <Sparkle
        duration={Math.floor(Math.random() * 10000) + 10000}
        className="flex-col text-left p-3 md:p-5 lg:p-10 gap-5 min-h-full"
      >
        <p>
          I&apos;m Laxmirlola, a full-stack developer who enjoys building
          products end to end, from REST APIs and databases to clean, responsive
          interfaces.
        </p>
        <p>
          My core stack is Java and Spring Boot on the backend and React on the
          frontend, alongside the MERN stack. Lately I&apos;ve been focused on
          AI integration: VeriFact AI uses a RAG pipeline over 72k+ articles,
          and my email reply generator runs on LLM APIs.
        </p>
        <p>
          I care about reliable software, so I write unit tests, set up CI/CD
          with GitHub Actions and keep my projects deployed. I&apos;m looking
          for a full-time role where I can ship real features and keep learning.
        </p>
      </Sparkle>

      <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] transition duration-200 shadow-input dark:shadow-none flex flex-col space-y-4 p-10">
        <p className="text-lg lg:text-3xl font-extrabold">
          <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
            My tech stack
          </span>
        </p>

        <div className="space-y-5 py-2">
          {skillGroups.map(({ title, items }) => (
            <div key={title}>
              <p className="text-xs sm:text-sm font-bold uppercase opacity-60 mb-2">
                {title}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <div
                    key={skill}
                    className="bg-white/10 text-white text-sm font-semibold px-3 py-1.5 rounded-full shadow-lg hover:bg-white/20 transition duration-200 ease-in-out"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
