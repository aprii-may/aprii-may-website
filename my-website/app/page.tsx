import FolderButton from "@/components/FolderButton";
import SoundToggle from "@/components/SoundToggle";
import ThemeToggle from "@/components/ThemeToggle";
import TypedText from "@/components/TypedText";
import WindowCard from "@/components/WindowCard";

export default function Home() {
  return (
    <>
      <div className="absolute left-2.5 top-2 flex text-icon">
        <ThemeToggle />
        <SoundToggle />
      </div>
      <WindowCard title="Home">
        <h1 className="text-4xl font-bold sm:text-6xl lg:text-[4.375rem] lg:leading-tight">
          <TypedText text="Hi, I’m April!" />
        </h1>
        <p className="mt-4 text-base sm:text-xl lg:mt-5 lg:text-[1.375rem]">
          A mathematics &amp; computer science student at UCLA
        </p>
        <div className="mt-6 lg:mt-7">
          <FolderButton />
        </div>
      </WindowCard>
    </>
  );
}
