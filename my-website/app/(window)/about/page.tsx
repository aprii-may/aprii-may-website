import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Ribbon from "@/components/Ribbon";
import books from "@/public/about/books.jpg";
import daisy from "@/public/about/daisy.png";
import library from "@/public/about/library.jpg";
import rabbitSitting from "@/public/about/rabbit-sitting.png";
import rabbitStanding from "@/public/about/rabbit-standing.png";

export const metadata: Metadata = { title: "About | April Pan" };

const heading = "text-3xl font-bold text-[var(--title)]";
const text = "text-base sm:text-xl lg:text-[1.375rem] lg:leading-[1.875rem]";

// On phones, everything is one column with the photos centered.
// On bigger screens (the "md:" classes), it's a grid of 3 columns and 3 rows.
// Add as much as you like. The middle of the window scrolls when it's full.
export default function About() {
  return (
    <div className="grid gap-x-[0.9375rem] gap-y-7 pt-4 md:-mb-6 md:grid-cols-[14.25rem_1fr_15.625rem] md:grid-rows-[auto_auto_1fr] md:gap-y-0 md:pt-0">
      {/* Left column, top 2 rows */}
      <div className="mx-auto w-56 md:row-span-2 md:w-full">
        <Photo
          src={library}
          alt="April sitting on wooden steps between tall bookshelves"
          caption="Random Library in Chengdu, China"
          shape="228 / 298"
          daisy={daisy}
          rabbit={rabbitSitting}
        />
      </div>

      {/* Middle and right columns, top row */}
      <section className="md:col-span-2 md:mb-7 md:pl-3">
        <h1 className={heading}>About Me</h1>
        <div className={`mt-3 space-y-4 ${text}`}>
          <p>
            Hi, I’m April! I’m an undergraduate student studying mathematics and
            computer science at UCLA.
          </p>
          <p>
            In my free time, I enjoy playing horror video games, playing tennis,
            dancing, and eating good food with friends! :D
          </p>
        </div>
      </section>

      {/* Left and middle columns, bottom row */}
      <section className="md:col-span-2 md:col-start-1 md:row-start-3 md:mt-4">
        <h2 className={heading}>Education</h2>
        <div className={`mt-3 md:whitespace-nowrap ${text}`}>
          <Ribbon>
            <p>University of California, Los Angeles</p>
            <p>B.S. in Mathematics of Computation</p>
          </Ribbon>
        </div>
        <p className="mt-3 max-w-[24rem] leading-[1.375rem]">
          Coursework: Data Structures &amp; Algorithms, Object-Oriented
          Programming, Linear Algebra Theory, Discrete Math, Probability,
          Differential Equations
        </p>
      </section>

      {/* Right column, bottom 2 rows */}
      <div className="mx-auto w-60 md:col-start-3 md:row-span-2 md:row-start-2 md:w-full">
        <Photo
          src={books}
          alt="A bookstore with tables of books and shelves up to the ceiling"
          caption="More Books!"
          shape="250 / 268"
          daisy={daisy}
          rabbit={rabbitStanding}
        />
      </div>
    </div>
  );
}
