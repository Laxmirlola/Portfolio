import React from "react";
import { education, certifications } from "@/data";
import { Sparkle } from "./ui/Sparkle";

const Education = (): JSX.Element => (
  <section id="education" className="py-20 w-full">
    <h3 className="title">
      My{" "}
      <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
        education.
      </span>
    </h3>

    <div className="w-full mt-12 space-y-6">
      {education.map(({ id, institute, degree, score, period, location }) => (
        <Sparkle key={id} duration={Math.floor(Math.random() * 10000) + 10000}>
          <div className="w-full p-4 md:p-6 lg:p-8 text-start">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <h4 className="text-lg lg:text-2xl font-extrabold">{institute}</h4>
                <p className="mt-2 font-bold">
                  <span className="bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
                    {degree}
                  </span>
                </p>
                <p className="mt-2 font-semibold">{score}</p>
              </div>
              <div className="sm:text-end opacity-80 shrink-0">
                <p>{period}</p>
                <p>{location}</p>
              </div>
            </div>
          </div>
        </Sparkle>
      ))}
    </div>

    <h4 className="text-2xl lg:text-3xl font-extrabold text-center mt-16">
      Certifications
    </h4>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {certifications.map(({ id, name, detail }) => (
        <div
          key={id}
          className="rounded-3xl border border-white/10 bg-white/5 p-5 lg:p-8 text-start"
        >
          <p className="font-extrabold text-lg">{name}</p>
          <p className="opacity-70 mt-2">{detail}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
