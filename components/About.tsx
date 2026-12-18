import React from "react";
import { Sparkle } from "./ui/Sparkle";
import { techStackGroups, education } from "@/data";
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
          I&apos;m Laxmirlola, a Computer Science graduate from KIIT University
          (class of 2026) who builds full stack web apps with an AI layer.
        </p>
        <p>
          I&apos;ve built a fake-news verifier that combines an ML classifier,
          RAG search and an LLM, a Spring Boot + React email assistant on
          Gemini, a WebRTC video-calling app and a Node.js marketplace. I enjoy
          the whole path from API design to a deployed app.
        </p>
        <p>
          I&apos;m looking for a full-time developer role where I can ship
          features end to end and keep growing on the backend and AI side.
        </p>
        <div className="mt-4 rounded-2xl border border-white/10 p-4">
          <p className="font-extrabold">Education</p>
          <p className="mt-1">{education.degree}</p>
          <p className="opacity-80">
            {education.school} · {education.period} · {education.grade}
          </p>
        </div>
      </Sparkle>

      <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] transition duration-200 shadow-input dark:shadow-none flex flex-col space-y-4 p-10">
        <p className="text-lg lg:text-3xl font-extrabold">
          <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
            Tech stack
          </span>
        </p>

        <div className="space-y-4 py-2">
          {techStackGroups.map(({ label, items }) => (
            <div key={label}>
              <p className="text-xs uppercase tracking-wider opacity-60 mb-2">
                {label}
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
