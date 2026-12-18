"use client";

import React from "react";
import { socialMedia } from "@/data";

export const Socials = (): JSX.Element => (
  <div className="flex items-center">
    {socialMedia.map(({ id, link, img, label }) => (
      <a
        key={id}
        href={link}
        target={link.startsWith("mailto:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="w-10 h-10 cursor-pointer flex justify-center items-center transform transition-all duration-300 ease-in-out hover:scale-110"
      >
        <img src={img} alt={label} width={20} height={20} />
      </a>
    ))}
  </div>
);
