import type { Metadata } from "next";
import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ContactIcons";
import Photo from "@/components/Photo";
import Ribbon from "@/components/Ribbon";
import daisy from "@/public/about/daisy.png";
import bookstore from "@/public/contact/bookstore.jpg";
import fluffy from "@/public/contact/fluffy.jpg";
import rabbitBouquet from "@/public/contact/rabbit-bouquet.png";
import rabbit from "@/public/contact/rabbit.jpg";

export const metadata: Metadata = { title: "Contact | April Pan" };

// Where the three banners go.
const email = "apriimay@g.ucla.edu";
const linkedIn = "https://www.linkedin.com/in/april-pan/";
const gitHub = "https://github.com/aprii-may";

const heading = "text-3xl font-bold text-[var(--title)]";
const text = "text-base sm:text-xl lg:text-[1.375rem] lg:leading-[1.875rem]";
const link = `flex min-h-[3.875rem] items-center gap-3 pl-3.5 ${text}`;

// On phones, everything is one column. On bigger screens (the "md:" classes),
// the top and bottom halves each sit side by side.
export default function Contact() {
  return (
    <div className="pt-4 md:-mb-6 md:pt-0">
      {/* Top half */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-[17.5rem_1fr] md:gap-8">
        <div className="mx-auto w-60 max-w-full md:w-full">
          <Photo
            src={bookstore}
            alt="A bookstore with hanging banners, brick walls and a white Moomin figure"
            caption="This place had very nice jasmine perfume."
            shape="280 / 372"
            daisy={daisy}
            rabbit={rabbitBouquet}
          />
        </div>

        <div className="text-center">
          <h1 className={heading}>Contact Me</h1>
          <div className="mt-3 text-left">
            <Ribbon href={`mailto:${email}`}>
              <span className={link}>
                <EmailIcon />
                {email}
              </span>
            </Ribbon>
          </div>

          <h2 className={`mt-3.5 ${heading}`}>Other Links</h2>
          <div className="mt-3 space-y-3.5 text-left">
            <Ribbon href={linkedIn}>
              <span className={link}>
                <LinkedInIcon />
                LinkedIn
              </span>
            </Ribbon>
            <Ribbon href={gitHub}>
              <span className={link}>
                <GitHubIcon />
                GitHub
              </span>
            </Ribbon>
          </div>
          <p className="mt-3">Clicking any button will open a new tab!</p>
        </div>
      </div>

      {/* Bottom half */}
      <div className="mt-7 grid gap-7 md:mt-5 md:grid-cols-[1fr_18.75rem] md:gap-8">
        <section>
          <h2 className={heading}>Fun Fact</h2>
          <p className={`mt-2 ${text}`}>
            Rabbits are my favorite animal! My family owned 4 bunnies &amp; I
            raised a Czech Spot called Fluffy
          </p>
        </section>

        <div className="mx-auto grid w-full max-w-75 grid-cols-2 gap-5">
          <Photo
            src={fluffy}
            video="/contact/fluffy.mp4"
            alt="Fluffy, a white rabbit with black spots, eating leaves"
            caption="Fluffy"
            shape="1 / 1"
            daisy={daisy}
          />
          <Photo
            src={rabbit}
            alt="A white rabbit with black spots sitting by a brick path"
            shape="1 / 1"
            daisy={daisy}
            daisyCorner="bottom right"
          />
        </div>
      </div>
    </div>
  );
}
