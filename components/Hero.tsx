import Button from "./Button";
import { education } from "@/data";
import Reveal from "./ui/Reveal";
import { Spotlight } from "./ui/Spotlight";

const Hero = () => {
  return (
    <div className="pb-20 pt-36 relative">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight className="h-[100vh] w-[50vw] top-10 left-full" fill="red" />
        <Spotlight className="left-80 top-28 h-[100vh] w-[50vw]" fill="red" />
      </div>
      <div className="text-center my-20 mx-auto max-w-[900px] justify-center flex flex-col ">
        <Reveal>
          <h1 className="text-center text-4xl md:text-6xl lg:text-8xl font-extrabold">
            Hey, I&apos;m {""}
            <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
              Laxmirlola Behera!
            </span>
          </h1>
        </Reveal>
        <h2 className="title my-6 text-xl md:text-3xl lg:text-5xl">
          Full Stack Developer building AI-powered web apps
        </h2>
        <p className="max-w-[700px] mx-auto">
          I build end-to-end apps with React, Node.js, Spring Boot and FastAPI,
          and bring in AI where it helps: RAG search with FAISS and LLM APIs
          like Groq and Gemini.
        </p>
        <p className="max-w-[700px] mx-auto mt-4 opacity-80">
          B.Tech CSE, KIIT ({education.period.split(" - ")[1]}) · {education.grade} ·
          Open to full-time developer roles
        </p>
        <div className="mt-10 mx-auto flex flex-col sm:flex-row gap-4">
          <a href="#projects">
            <Button
              title="View projects"
              icon={<img src="/assets/link.svg" alt="" />}
              position="right"
              as="span"
            />
          </a>
          <a href="#contact">
            <Button
              title="Contact me"
              icon={<img src="/assets/send.svg" alt="" />}
              position="right"
              as="span"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
