import FolderButton from "@/components/FolderButton";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="w-full max-w-3xl overflow-hidden rounded-2xl bg-card">
        <div className="border-b-4 border-ink bg-bar px-8 py-3 text-xl font-bold">
          Home
        </div>
        <div className="px-6 py-16 text-center">
          <h1 className="text-4xl font-bold sm:text-6xl">Hi, I&apos;m April!</h1>
          <p className="mt-6 text-lg font-semibold sm:text-xl">
            A mathematics &amp; computer science student at UCLA
          </p>
          <div className="mt-8">
            <FolderButton />
          </div>
        </div>
        <div className="h-12 border-t-4 border-ink bg-bar" />
      </section>
    </main>
  );
}