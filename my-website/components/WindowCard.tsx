import "./folder-animation.css";

type WindowCardProps = {
  title: string; // the text in the top bar
  children: React.ReactNode; // whatever goes in the middle
};

// The gray window in the center of the page. Reuse it on every page.
export default function WindowCard({ title, children }: WindowCardProps) {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-16 lg:py-8">
      <section className="home-card w-full max-w-[44.625rem] overflow-hidden rounded-lg border-[1px] border-ink bg-card">
        <div className="flex h-12 items-center border-b-[1px] border-ink bg-bar px-5 text-lg sm:px-9 lg:h-[3.375rem] lg:text-[1.375rem]">
          {title}
        </div>
        <div className="px-5 py-10 text-center lg:pb-7 lg:pt-12">{children}</div>
        <div className="h-12 border-t-[1px] border-ink bg-bar lg:h-[3.25rem]" />
      </section>
    </main>
  );
}
