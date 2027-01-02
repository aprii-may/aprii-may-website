import type { Metadata } from "next";
import ProjectCard, { type Project } from "@/components/ProjectCard";
import myopia from "@/public/work/myopia.jpg";
import predictionMarkets from "@/public/work/prediction-markets.jpg";
import shake from "@/public/work/shake.jpg";

export const metadata: Metadata = { title: "Work | April Pan" };

// The first project is at the top left, and the next one is to its right.
// To add a project, copy one { } block and paste it where you want it.
const projects: Project[] = [
  {
    name: "Shake",
    links: [
      {
        name: "GitHub",
        href: "https://github.com/aprii-may/Fall-2026-Shake-IOS-Application",
      },
      {
        name: "Demo",
        href: "https://www.figma.com/deck/XaNRgz4AiIHJFccK380fV1/Shake-Demo-Day-Link?node-id=1-42&t=ZoBBR1295vtaMnF9-1",
      },
    ],
    picture: shake,
    alt: "The Shake logo, a colorful handshake",
    description:
      "Released on Apple’s TestFlight. IOS App That Keeps Track of All Bets, Dares, IOUs and Favors With Friends in a Fun and Fast Way.",
    tools: "JavaScript, Expo, React Native, Supabase, PostgreSQL, Figma",
  },
  {
    name: "Prediction Markets",
    links: [
      {
        name: "GitHub",
        href: "https://github.com/aprii-may/Spring-2026-Prediction-Market-Trading-Bot",
      },
    ],
    picture: predictionMarkets,
    alt: "Trading charts above the Kalshi, NOAA and Coinbase logos",
    description:
      "Quantitative Trading Bot Targeting Kalshi Prediction Markets, Focusing on Weather, Crypto, and Sports Contracts",
    tools: "Python, Jupyter Notebook",
  },
  {
    name: "Myopia Prediction",
    links: [
      {
        name: "GitHub",
        href: "https://github.com/aprii-may/Summer-2024-Onset-Myopia-Prediction",
      },
    ],
    picture: myopia,
    alt: "Research poster about predicting juvenile myopia with machine learning",
    description:
      "Research Project for UC Irvine COSMOS. Used Machine Learning to Predict Juvenile Myopia Onset Based on Demographic and Ocular Measurements",
    tools: "R, XGBoost",
  },
];

// Two projects side by side, or one on phones.
export default function Work() {
  return (
    <section>
      <h1 className="text-3xl font-bold text-[var(--title)]">Projects</h1>
      <div className="mt-5 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-x-10">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>
  );
}
