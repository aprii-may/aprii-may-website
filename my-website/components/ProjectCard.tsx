"use client";

import Image, { type StaticImageData } from "next/image";
import { Fragment } from "react";
import PopButton from "@/components/PopButton";
import { playSound } from "@/lib/sound";

export type Project = {
  name: string;
  links: { name: string; href: string }[]; // shown next to the project's name
  picture: StaticImageData;
  alt: string; // describes the picture for people who can't see it
  description: string;
  tools: string;
};

// The brown box for one project. The tools stay at the bottom of the box,
// so they line up when the descriptions have different lengths.
// The box grows and pops once when a mouse moves onto it, like the banners.
export default function ProjectCard({
  name,
  links,
  picture,
  alt,
  description,
  tools,
}: Project) {
  return (
    <article
      className="flex flex-col rounded-[0.625rem] border border-ink bg-bar px-4 py-5 transition-transform duration-200 ease-out hover:scale-[1.03]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") playSound();
      }}
    >
      <div className="flex flex-wrap gap-x-1.5 text-lg text-ink sm:text-xl lg:text-[1.3125rem]">
        <h2 className="font-bold">{name}</h2>
        {links.map((link) => (
          <Fragment key={link.name}>
            <span aria-hidden="true">|</span>
            <PopButton
              href={link.href}
              label={`${name} ${link.name}`}
              className="underline decoration-1 underline-offset-4"
            >
              {link.name}
            </PopButton>
          </Fragment>
        ))}
      </div>
      <Image
        src={picture}
        alt={alt}
        sizes="(min-width: 48rem) 30rem, 100vw"
        className="mt-3 aspect-[276/234] w-full rounded-[0.1875rem] border border-ink object-cover"
      />
      <p className="my-5 leading-[1.40625rem]">{description}</p>
      <p className="mt-auto leading-[1.40625rem]">{tools}</p>
    </article>
  );
}
